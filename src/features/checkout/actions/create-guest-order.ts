"use server";

import { randomUUID } from "node:crypto";
import { Prisma } from "../../../../generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  normalizeCheckoutEmail,
  normalizeCheckoutPhone,
  validateCheckoutCustomer,
} from "../schemas/checkoutSchema";
import type { CheckoutActionState } from "../types/checkout";

function stringField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function createGuestOrder(
  _previousState: CheckoutActionState,
  formData: FormData,
): Promise<CheckoutActionState> {
  const customerInput = {
    fullName: stringField(formData, "fullName"),
    email: stringField(formData, "email"),
    phone: stringField(formData, "phone"),
  };
  const fieldErrors = validateCheckoutCustomer(customerInput);
  if (Object.keys(fieldErrors).length) {
    return {
      status: "invalid",
      fieldErrors,
      message: "Check the highlighted fields and try again.",
    };
  }

  const productId = stringField(formData, "productId").trim();
  if (!productId || productId.length > 64) {
    return { status: "error", message: "This product is unavailable for checkout." };
  }

  const fullName = customerInput.fullName.trim();
  const email = normalizeCheckoutEmail(customerInput.email);
  const phone = normalizeCheckoutPhone(customerInput.phone);
  const reference = `IS-${randomUUID().replaceAll("-", "").slice(0, 20).toUpperCase()}`;

  try {
    const result = await prisma.$transaction(async (tx) => {
      const product = await tx.product.findFirst({
        where: {
          id: productId,
          type: "LOOP",
          status: "PUBLISHED",
        },
        select: {
          id: true,
          title: true,
          type: true,
          prices: {
            where: { currency: "NGN" },
            select: { amount: true },
            take: 1,
          },
        },
      });

      const price = product?.prices[0]?.amount;
      if (!product || !price || !price.isFinite() || price.lessThanOrEqualTo(0)) {
        return { available: false as const };
      }

      const customer = await tx.customer.upsert({
        where: { email },
        update: { fullName, phone },
        create: { fullName, email, phone },
        select: { id: true },
      });

      const order = await tx.order.create({
        data: {
          reference,
          customerId: customer.id,
          status: "PENDING",
          totalAmount: new Prisma.Decimal(price),
          currency: "NGN",
          items: {
            create: {
              productId: product.id,
              productName: product.title,
              productType: product.type,
              unitPrice: new Prisma.Decimal(price),
              quantity: 1,
              subtotal: new Prisma.Decimal(price),
            },
          },
        },
        select: { reference: true },
      });

      return { available: true as const, orderReference: order.reference };
    });

    if (!result.available) {
      return {
        status: "error",
        message: "This loop is no longer available for checkout. Return to the loop store and choose another product.",
      };
    }

    return { status: "success", orderReference: result.orderReference };
  } catch (error) {
    console.error("Guest checkout order creation failed:", error);
    return {
      status: "error",
      message: "We could not create your order just now. Please try again.",
    };
  }
}
