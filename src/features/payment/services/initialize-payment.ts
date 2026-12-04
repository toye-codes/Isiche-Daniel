import { randomUUID } from "node:crypto";

import { prisma } from "@/lib/prisma";
import { paystack } from "@/lib/paystack/client";

import { toPaystackAmount } from "../utility/to-paystack-amount";

export async function initializePayment(orderReference: string) {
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
      metadata: JSON.stringify({
        orderReference: order.reference,
        orderId: order.id,
      }),
    });

    console.log("[Paystack Raw Response]", JSON.stringify(response, null, 2));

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
