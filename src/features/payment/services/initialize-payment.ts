import { randomUUID } from "node:crypto";

import { prisma } from "@/lib/prisma";
import { paystack } from "@/lib/paystack/client";

import { toPaystackAmount } from "../utility/to-paystack-amount";

export async function initializePayment(orderReference: string) {
  const callbackUrl = process.env.PAYMENT_CALLBACK_URL?.trim();
  if (!callbackUrl) {
    throw new Error("PAYMENT_CALLBACK_URL is not configured");
  }

  let parsedCallbackUrl: URL;
  try {
    parsedCallbackUrl = new URL(callbackUrl);
  } catch {
    throw new Error("PAYMENT_CALLBACK_URL must be an absolute URL");
  }
  if (
    !["http:", "https:"].includes(parsedCallbackUrl.protocol) ||
    (process.env.NODE_ENV === "production" && parsedCallbackUrl.protocol !== "https:")
  ) {
    throw new Error("PAYMENT_CALLBACK_URL must use HTTPS in production");
  }

  const order = await prisma.order.findUnique({
    where: {
      reference: orderReference,
    },
    include: {
      customer: true,
    },
  });

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.status !== "PENDING") {
    throw new Error("This order is not available for payment");
  }

  const amount = toPaystackAmount(order.totalAmount.toString(), order.currency);

  const paymentReference = `pay-${randomUUID()}`;

  const payment = await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: "PAYSTACK",
      reference: paymentReference,
      amount: order.totalAmount,
      currency: order.currency,
      status: "PENDING",
    },
  });

  try {
    const response = await paystack.transaction.initialize({
      email: order.customer.email,
      amount,
      currency: order.currency,
      reference: paymentReference,
      callback_url: callbackUrl,
      metadata: JSON.stringify({
        orderReference: order.reference,
        orderId: order.id,
      }),
    });

    if (!response.status || !response.data) {
      throw new Error(response.message || "Paystack rejected the transaction");
    }

    const responseData = response.data as {
      authorization_url?: unknown;
    };

    const authorizationUrl = responseData.authorization_url;

    if (typeof authorizationUrl !== "string" || !authorizationUrl) {
      throw new Error("Paystack returned no authorization URL");
    }

    return {
      authorizationUrl,
      paymentReference,
    };
  } catch (error) {
    console.error("[Paystack Initialization Error]:", error);

    await prisma.payment.update({
      where: {
        id: payment.id,
      },
      data: {
        status: "FAILED",
      },
    });

    throw new Error(
      error instanceof Error
        ? error.message
        : "Unable to initialize payment with Paystack",
    );
  }
}
