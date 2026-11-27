"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth/admin";
import { Prisma } from "../../../../generated/prisma/client";

type CreateLoopProductInput = {
  title: string;
  slug: string;
  description: string;
  bpm: number;
  musicalKey: string;
  audioFormat: string;
  prices: {
    currency: string;
    amount: string;
  }[];
};

export async function createLoopProduct(input: CreateLoopProductInput) {
  await requireAdmin();

  if (!input || typeof input !== "object") {
    throw new Error("Product details are required.");
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  const slug = typeof input.slug === "string" ? input.slug.trim().toLowerCase() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";

  if (!title || !slug || !description) {
    throw new Error("Title, slug, and description are required.");
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Slug must contain lowercase letters, numbers, and single hyphens only.");
  }
  if (!Number.isInteger(input.bpm) || input.bpm < 1) {
    throw new Error("BPM must be a positive whole number.");
  }
  const musicalKey = typeof input.musicalKey === "string" ? input.musicalKey.trim() : "";
  const audioFormat = typeof input.audioFormat === "string" ? input.audioFormat.trim().toUpperCase() : "";
  if (!musicalKey) throw new Error("Musical key is required.");
  if (!audioFormat || !/^[A-Z0-9]{2,8}$/.test(audioFormat)) {
    throw new Error("A valid audio format is required.");
  }
  if (title.length > 160 || description.length > 5000 || musicalKey.length > 40) {
    throw new Error("One or more product fields exceed the allowed length.");
  }

  if (!Array.isArray(input.prices) || !input.prices.length) {
    throw new Error("At least one product price is required.");
  }

  const normalizedPrices = input.prices.map((price) => {
    if (!price || typeof price.currency !== "string" || typeof price.amount !== "string") {
      throw new Error("Each price must include a currency and amount.");
    }
    const currency = price.currency.trim().toUpperCase();
    let amount: Prisma.Decimal;
    try {
      amount = new Prisma.Decimal(price.amount);
    } catch {
      throw new Error(`Invalid price for ${currency || "selected currency"}.`);
    }

    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new Error(`Invalid currency: ${currency}`);
    }

    if (!amount.isFinite() || amount.lessThanOrEqualTo(0)) {
      throw new Error(`Invalid price for ${currency}.`);
    }

    if (amount.decimalPlaces() > 3) {
      throw new Error(
        `Price for ${currency} cannot have more than 3 decimal places.`,
      );
    }

    return { currency, amount };
  });

  const currencies = normalizedPrices.map((price) => price.currency);

  if (new Set(currencies).size !== currencies.length) {
    throw new Error("Each currency can only be added once.");
  }

  const findMatchingDraft = async () => {
    const existing = await prisma.product.findUnique({
      where: { slug },
      include: { prices: true },
    });
    if (!existing) return null;
    const samePrices = existing.prices.length === normalizedPrices.length && normalizedPrices.every((price) => {
      const existingPrice = existing.prices.find((item) => item.currency === price.currency);
      return existingPrice?.amount.equals(price.amount) ?? false;
    });
    const sameProduct = existing.type === "LOOP" && existing.status === "DRAFT" && existing.title === title &&
      existing.description === description && existing.bpm === input.bpm && existing.musicalKey === musicalKey &&
      existing.audioFormat === audioFormat && samePrices;
    if (!sameProduct) throw new Error("A product with this slug already exists. Choose a different slug.");
    return existing.id;
  };

  // Reuse an identical draft if a previous request created it but its response was lost.
  const existingId = await findMatchingDraft();
  if (existingId) {
    revalidatePath("/admin/products");
    return { productId: existingId };
  }

  let productId: string;
  try {
    const product = await prisma.product.create({
      data: {
        title,
        slug,
        description,
        type: "LOOP",
        status: "DRAFT",
        bpm: input.bpm,
        musicalKey,
        audioFormat,
        prices: { create: normalizedPrices },
      },
      select: { id: true },
    });
      
    productId = product.id;
    
  } catch (error) {
    if ((error as { code?: string }).code !== "P2002") throw error;
    
    const racedId = await findMatchingDraft();
    
    if (!racedId) throw error;
    
    productId = racedId;
  }

  revalidatePath("/admin/products");
  return { productId };
}
