"use server";

import { randomUUID } from "node:crypto";
import { Prisma } from "../../../../generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { slugifyProductName } from "@/lib/product-url";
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
          audioDownloadPath: true,
          audioFormat: true,
          prices: {
            where: { currency: "NGN" },
            select: { amount: true, currency: true },
            take: 1,
          },
        },
      });

      const selectedPrice = product?.prices[0];
      if (
        !product ||
        !selectedPrice ||
        !selectedPrice.amount.isFinite() ||
        selectedPrice.amount.lessThanOrEqualTo(0) ||
        selectedPrice.amount.decimalPlaces() > 2
      ) {
        return { available: false as const };
      }

      const downloadPathSnapshot = product.audioDownloadPath?.trim() || null;
      const fileName =
        downloadPathSnapshot && product.audioFormat
          ? `${slugifyProductName(product.title)}.${product.audioFormat.toLowerCase()}`
          : null;

      const customer = await tx.customer.upsert({
        where: { email },
        update: {},
        create: { fullName, email, phone },
        select: { id: true, fullName: true, phone: true },
      });

      const missingCustomerDetails = {
        ...(customer.fullName.trim() ? {} : { fullName }),
        ...(customer.phone?.trim() ? {} : { phone }),
      };
      if (Object.keys(missingCustomerDetails).length > 0) {
        await tx.customer.update({
          where: { id: customer.id },
          data: missingCustomerDetails,
        });
      }

      const order = await tx.order.create({
        data: {
          reference,
          customerId: customer.id,
          status: "PENDING",
          totalAmount: new Prisma.Decimal(selectedPrice.amount),
          currency: selectedPrice.currency,
          items: {
            create: {
              productId: product.id,
              productName: product.title,
              productType: product.type,
              unitPrice: new Prisma.Decimal(selectedPrice.amount),
              quantity: 1,
              subtotal: new Prisma.Decimal(selectedPrice.amount),
              downloadPathSnapshot,
              fileName,
            },
          },
        },
        select: { reference: true, totalAmount: true, currency: true },
      });

      return {
        available: true as const,
        orderReference: order.reference,
        orderAmount: order.totalAmount.toString(),
        currency: order.currency,
      };
    });

    if (!result.available) {
      return {
        status: "error",
        message: "This loop is no longer available for checkout. Return to the loop store and choose another product.",
      };
    }

    return {
      status: "success",
      orderReference: result.orderReference,
      orderAmount: result.orderAmount,
      currency: result.currency,
    };
  } catch (error) {
    console.error("Guest checkout order creation failed:", error);
    return {
      status: "error",
      message: "We could not create your order just now. Please try again.",
    };
  }
}
