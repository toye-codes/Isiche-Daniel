import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

import { deliverOrder } from "@/features/downloads/services/deliver-order";
import { prisma } from "@/lib/prisma";
import { createAdminNotificationSafely } from "@/features/notifications/services/prisma-notification-service";
import { notifyOrderPaid } from "@/features/notifications/services/notification-events";

import { toPaystackAmount } from "@/features/payment/utility/to-paystack-amount";

export const runtime = "nodejs";

type PaystackWebhookEvent = {
  event?: string;
  data?: {
    id?: number | string;
    status?: string;
    reference?: string;
    amount?: number;
    currency?: string;
    paid_at?: string | null;
  };
};

function verifyPaystackSignature(
  payload: string,
  signature: string,
  secretKey: string,
) {
  const expectedSignature = createHmac("sha512", secretKey)
    .update(payload)
    .digest();

  if (!/^[a-f0-9]{128}$/i.test(signature)) {
    return false;
  }

  const receivedSignature = Buffer.from(signature, "hex");

  return (
    receivedSignature.length === expectedSignature.length &&
    timingSafeEqual(receivedSignature, expectedSignature)
  );
}

export async function POST(request: Request) {
  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!secretKey) {
      console.error("[Paystack Webhook]: Secret key is not configured");

      return NextResponse.json(
        { error: "Webhook configuration error" },
        { status: 500 },
      );
    }

    // Read the original request body before parsing JSON.
    const rawBody = await request.text();

    const signature = request.headers.get("x-paystack-signature");

    if (!signature || !verifyPaystackSignature(rawBody, signature, secretKey)) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 401 },
      );
    }

    const event = JSON.parse(rawBody) as PaystackWebhookEvent;

    // We currently only need successful charge notifications.
    if (event.event !== "charge.success") {
      return NextResponse.json({ received: true });
    }

    const transaction = event.data;

    if (
      !transaction ||
      typeof transaction.reference !== "string" ||
      typeof transaction.amount !== "number" ||
      typeof transaction.currency !== "string" ||
      transaction.status !== "success"
    ) {
      return NextResponse.json(
        { error: "Invalid transaction notification" },
        { status: 400 },
      );
    }

    const payment = await prisma.payment.findUnique({
      where: {
        reference: transaction.reference,
      },
      include: {
        order: {
          include: {
            customer: { select: { fullName: true } },
          },
        },
      },
    });

    if (!payment) {
      console.warn(
        "[Paystack Webhook]: No payment found for reference",
        transaction.reference,
      );

      // Acknowledge unknown references to avoid endless retries.
      return NextResponse.json({ received: true });
    }

    if (payment.provider !== "PAYSTACK") {
      return NextResponse.json({ received: true });
    }

    // Confirm the transaction matches our original payment.
    const expectedAmount = toPaystackAmount(
      payment.amount.toString(),
      payment.currency,
    );

    if (
      transaction.amount !== expectedAmount ||
      transaction.currency !== payment.currency
    ) {
      console.error(
        "[Paystack Webhook]: Transaction amount or currency mismatch",
        {
          reference: transaction.reference,
        },
      );

      return NextResponse.json(
        { error: "Transaction details do not match" },
        { status: 400 },
      );
    }

    const paidAt = transaction.paid_at
      ? new Date(transaction.paid_at)
      : new Date();

    if (Number.isNaN(paidAt.getTime())) {
      return NextResponse.json(
        { error: "Invalid payment date" },
        { status: 400 },
      );
    }

    const outcome = await prisma.$transaction(async (tx) => {
      const currentPayment = await tx.payment.findUnique({
        where: {
          id: payment.id,
        },
        include: {
          order: true,
        },
      });

      if (!currentPayment) {
        throw new Error("Payment record no longer exists");
      }

      if (currentPayment.status !== "PAID") {
        await tx.payment.update({
          where: {
            id: currentPayment.id,
          },
          data: {
            status: "PAID",
            paidAt,
            providerTransactionId:
              transaction.id !== undefined
                ? String(transaction.id)
                : undefined,
          },
        });
      }

      let orderTransitionedToPaid = false;

      // Never overwrite an order that has already been cancelled or refunded.
      if (currentPayment.order.status === "PENDING") {
        // Compare-and-set so a concurrent notification cannot overwrite the
        // original payment timestamp once the order has transitioned.
        const orderUpdate = await tx.order.updateMany({
          where: {
            id: currentPayment.orderId,
            status: "PENDING",
          },
          data: {
            status: "PAID",
            paidAt,
          },
        });
        orderTransitionedToPaid = orderUpdate.count === 1;
      }

      const latestOrder = await tx.order.findUnique({
        where: { id: currentPayment.orderId },
        select: { status: true },
      });

      if (
        latestOrder?.status !== "PAID" &&
        currentPayment.order.status !== "PAID"
      ) {
        console.error(
          "[Paystack Webhook]: Successful payment requires order review",
          {
            paymentReference: currentPayment.reference,
            orderReference: currentPayment.order.reference,
            orderStatus: latestOrder?.status ?? currentPayment.order.status,
          },
        );
      }

      return {
        orderId: currentPayment.orderId,
        shouldDeliver: latestOrder?.status === "PAID",
        orderTransitionedToPaid,
        orderReference: currentPayment.order.reference,
        customerName: payment.order.customer.fullName,
        totalAmount: currentPayment.order.totalAmount.toString(),
        currency: currentPayment.order.currency,
      };
    });

    if (outcome.orderTransitionedToPaid) {
      try {
        await notifyOrderPaid(
          {
            id: outcome.orderId,
            reference: outcome.orderReference,
            customerName: outcome.customerName,
            totalAmount: outcome.totalAmount,
            currency: outcome.currency,
          },
          true,
          createAdminNotificationSafely,
        );
      } catch (error) {
        console.error(
          "[Paystack Webhook] Order was paid, but its admin notification failed.",
          { orderId: outcome.orderId, error },
        );
      }
    }

    if (outcome.shouldDeliver) {
      await deliverOrder(outcome.orderId);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Paystack Webhook Error]:", error);

    return NextResponse.json(
      { error: "Unable to process webhook notification" },
      { status: 500 },
    );
  }
}
