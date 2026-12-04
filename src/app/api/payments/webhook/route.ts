import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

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
        order: true,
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
        throw new Error("Payment record no longer exists");
      }

      // Prevent duplicate webhook notifications from processing twice.
      if (currentPayment.status === "PAID") {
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

      // Never overwrite an order that has already been cancelled or refunded.
      if (currentPayment.order.status === "PENDING") {
        await tx.order.update({
          where: {
            id: currentPayment.orderId,
          },
          data: {
            status: "PAID",
          },
        });
      } else if (currentPayment.order.status !== "PAID") {
        console.error(
          "[Paystack Webhook]: Successful payment requires order review",
          {
            paymentReference: currentPayment.reference,
            orderReference: currentPayment.order.reference,
            orderStatus: currentPayment.order.status,
          },
        );
      }
    });

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Paystack Webhook Error]:", error);

    return NextResponse.json(
      { error: "Unable to process webhook notification" },
      { status: 500 },
    );
  }
}
