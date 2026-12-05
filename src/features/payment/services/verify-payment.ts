import {
  deliverOrder,
  type EmailDeliveryStatus,
} from "@/features/downloads/services/deliver-order";
import { prisma } from "@/lib/prisma";
import { paystack } from "@/lib/paystack/client";
import { createAdminNotificationSafely } from "@/features/notifications/services/prisma-notification-service";
import { notifyOrderPaid } from "@/features/notifications/services/notification-events";

import { toPaystackAmount } from "../utility/to-paystack-amount";

type PaystackVerificationData = {
  id?: number | string;
  status?: string;
  reference?: string;
  amount?: number;
  currency?: string;
  paid_at?: string | null;
};

type VerificationResult =
  | {
      verified: true;
      status: "success";
      orderReference: string;
      customerEmail: string;
      emailDeliveryStatus: EmailDeliveryStatus;
    }
  | {
      verified: false;
      status: "review_required";
      paymentConfirmed: true;
      orderReference: string;
    };

type VerificationTransactionResult = {
  result: VerificationResult;
  orderTransitionedToPaid: boolean;
};

export async function verifyPayment(reference: string) {
  const payment = await prisma.payment.findUnique({
    where: {
      reference,
    },
    include: {
      order: {
        include: {
          customer: { select: { fullName: true, email: true } },
        },
      },
    },
  });

  if (!payment) {
    throw new Error("Payment not found");
  }

  if (payment.provider !== "PAYSTACK") {
    throw new Error("Unsupported payment provider");
  }

  // Return immediately if this payment has already been verified.
  if (payment.status === "PAID" && payment.order.status === "PAID") {
    const delivery = await deliverOrder(payment.orderId);

    return {
      verified: true,
      status: "success",
      orderReference: payment.order.reference,
      customerEmail: payment.order.customer.email,
      emailDeliveryStatus:
        delivery.status === "skipped" ? "failed" : delivery.status,
    };
  }

  const response = await paystack.transaction.verify({ reference });
  if (!response.status || !response.data) {
    throw new Error(
      response.message || "Unable to verify transaction with Paystack",
    );
  }

  const transaction = response.data as unknown as PaystackVerificationData;

  // Confirm that Paystack verified the exact transaction we requested.
  if (transaction.reference !== payment.reference) {
    throw new Error("Transaction reference mismatch");
  }

  const expectedAmount = toPaystackAmount(
    payment.amount.toString(),
    payment.currency,
  );

  if (transaction.amount !== expectedAmount) {
    throw new Error("Transaction amount mismatch");
  }

  if (transaction.currency !== payment.currency) {
    throw new Error("Transaction currency mismatch");
  }

  // The API request succeeded, but the actual payment may not have.
  if (transaction.status !== "success") {
    if (transaction.status === "failed" || transaction.status === "abandoned") {
      await prisma.payment.update({
        where: {
          id: payment.id,
        },
        data: {
          status: "FAILED",
        },
      });
    }

    return {
      verified: false,
      status: transaction.status ?? "unknown",
      orderReference: payment.order.reference,
    };
  }

  const paidAt = transaction.paid_at
    ? new Date(transaction.paid_at)
    : new Date();

  if (Number.isNaN(paidAt.getTime())) {
    throw new Error("Invalid payment date returned by Paystack");
  }

  const outcome = await prisma.$transaction<VerificationTransactionResult>(async (tx) => {
    const currentPayment = await tx.payment.findUnique({
      where: {
        id: payment.id,
      },
      include: {
        order: true,
      },
    });

    if (!currentPayment) {
      throw new Error("Payment not found");
    }

    // Repeated verification of the same paid attempt is idempotent.
    if (
      currentPayment.status === "PAID" &&
      currentPayment.order.status === "PAID"
    ) {
      return {
        result: {
          verified: true,
          status: "success",
          orderReference: currentPayment.order.reference,
          customerEmail: payment.order.customer.email,
          emailDeliveryStatus: "pending",
        },
        orderTransitionedToPaid: false,
      };
    }

    // A successful Paystack charge must be recorded even when the order needs
    // review. Keep already-recorded payment details stable on retries.
    if (currentPayment.status !== "PAID") {
      await tx.payment.update({
        where: { id: currentPayment.id },
        data: {
          status: "PAID",
          paidAt,
          providerTransactionId:
            transaction.id !== undefined ? String(transaction.id) : undefined,
        },
      });
    }

    if (currentPayment.order.status === "PENDING") {
      // Compare-and-set prevents a concurrent cancellation/refund from being
      // overwritten after the order was read above.
      const orderUpdate = await tx.order.updateMany({
        where: { id: currentPayment.orderId, status: "PENDING" },
        data: { status: "PAID", paidAt },
      });

      if (orderUpdate.count === 1) {
        return {
          result: {
            verified: true,
            status: "success",
            orderReference: currentPayment.order.reference,
            customerEmail: payment.order.customer.email,
            emailDeliveryStatus: "pending",
          },
          orderTransitionedToPaid: true,
        };
      }
    }

    const latestOrder = await tx.order.findUnique({
      where: { id: currentPayment.orderId },
      select: { status: true },
    });

    // If this same attempt was already recorded and another attempt has since
    // completed the order, this is an idempotent success. A new successful
    // charge against an already-paid order needs manual review (possible double
    // charge), as does any charge for a cancelled or refunded order.
    if (latestOrder?.status === "PAID" && currentPayment.status === "PAID") {
      return {
        result: {
          verified: true,
          status: "success",
          orderReference: currentPayment.order.reference,
          customerEmail: payment.order.customer.email,
          emailDeliveryStatus: "pending",
        },
        orderTransitionedToPaid: false,
      };
    }

    return {
      result: {
        verified: false,
        status: "review_required",
        paymentConfirmed: true,
        orderReference: currentPayment.order.reference,
      },
      orderTransitionedToPaid: false,
    };
  });

  const result = outcome.result;
  if (outcome.orderTransitionedToPaid) {
    try {
      await notifyOrderPaid(
        {
          id: payment.orderId,
          reference: payment.order.reference,
          customerName: payment.order.customer.fullName,
          totalAmount: payment.order.totalAmount.toString(),
          currency: payment.order.currency,
        },
        true,
        createAdminNotificationSafely,
      );
    } catch (error) {
      console.error(
        "[Payment Verification] Order was paid, but its admin notification failed.",
        { orderId: payment.orderId, error },
      );
    }
  }

  if (result.verified && result.status === "success") {
    const delivery = await deliverOrder(payment.orderId);

    return {
      ...result,
      emailDeliveryStatus:
        delivery.status === "skipped" ? "failed" : delivery.status,
    };
  }

  return result;
}
