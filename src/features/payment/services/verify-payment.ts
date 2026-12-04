import { prisma } from "@/lib/prisma";
import { paystack } from "@/lib/paystack/client";

import { toPaystackAmount } from "../utility/to-paystack-amount";

type PaystackVerificationData = {
  id?: number | string;
  status?: string;
  reference?: string;
  amount?: number;
  currency?: string;
  paid_at?: string | null;
};

export async function verifyPayment(reference: string) {
  const payment = await prisma.payment.findUnique({
    where: {
      reference,
    },
    include: {
      order: true,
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
    return {
      verified: true,
      status: "success",
      orderReference: payment.order.reference,
    };
  }

const response = await paystack.transaction.verify({
  reference,
});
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

  await prisma.$transaction(async (tx) => {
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

    // Protect against repeated verification requests.
    if (
      currentPayment.status === "PAID" &&
      currentPayment.order.status === "PAID"
    ) {
      return;
    }

    await tx.payment.update({
      where: {
        id: currentPayment.id,
      },
      data: {
        status: "PAID",
        paidAt,
        providerTransactionId:
          transaction.id !== undefined ? String(transaction.id) : undefined,
      },
    });

    await tx.order.update({
      where: {
        id: currentPayment.orderId,
      },
      data: {
        status: "PAID",
      },
    });
  });

  return {
    verified: true,
    status: "success",
    orderReference: payment.order.reference,
  };
}
