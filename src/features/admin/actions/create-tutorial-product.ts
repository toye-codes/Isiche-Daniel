"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "../../../../generated/prisma/client";
import { requireAdmin } from "../../../lib/auth/admin";
import { prisma } from "../../../lib/prisma";

type CreateTutorialProductInput = {
  title: string;
  slug: string;
  description: string;
  skillLevel: string;
  tutorialUrl: string;
  prices: { currency: string; amount: string }[];
};

export async function createTutorialProduct(input: CreateTutorialProductInput) {
  await requireAdmin();
  if (!input || typeof input !== "object") throw new Error("Tutorial details are required.");

  const title = typeof input.title === "string" ? input.title.trim() : "";
  const slug = typeof input.slug === "string" ? input.slug.trim().toLowerCase() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const skillLevel = typeof input.skillLevel === "string" ? input.skillLevel.trim().toUpperCase() : "";
  const tutorialUrl = typeof input.tutorialUrl === "string" ? input.tutorialUrl.trim() : "";
  if (!title || !slug || !description) throw new Error("Title, slug, and description are required.");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("Slug must contain lowercase letters, numbers, and single hyphens only.");
  if (!(["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const).includes(skillLevel as "BEGINNER" | "INTERMEDIATE" | "ADVANCED")) {
    throw new Error("Choose a valid tutorial skill level.");
  }
  if (title.length > 160 || description.length > 5000) throw new Error("One or more tutorial fields exceed the allowed length.");
  if (tutorialUrl) {
    try {
      if (!/^https?:$/.test(new URL(tutorialUrl).protocol)) throw new Error();
    } catch {
      throw new Error("Tutorial URL must be a valid HTTP or HTTPS URL.");
    }
  }
  if (!Array.isArray(input.prices) || !input.prices.length) throw new Error("At least one tutorial price is required.");

  const prices = input.prices.map((price) => {
    if (!price || typeof price.currency !== "string" || typeof price.amount !== "string") throw new Error("Each price must include a currency and amount.");
    const currency = price.currency.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error(`Invalid currency: ${currency}`);
    let amount: Prisma.Decimal;
    try {
      amount = new Prisma.Decimal(price.amount);
    } catch {
      throw new Error(`Invalid price for ${currency}.`);
    }
    if (!amount.isFinite() || amount.lessThanOrEqualTo(0) || amount.decimalPlaces() > 3) throw new Error(`Invalid price for ${currency}.`);
    return { currency, amount };
  });
  if (new Set(prices.map((price) => price.currency)).size !== prices.length) throw new Error("Each currency can only be added once.");

  try {
    await prisma.product.create({
      data: {
        title,
        slug,
        description,
        type: "TUTORIAL",
        status: "DRAFT",
        skillLevel,
        tutorialUrl: tutorialUrl || null,
        prices: { create: prices },
      },
    });
  } catch (error) {
    if ((error as { code?: string }).code === "P2002") throw new Error("A product with this slug already exists. Choose a different slug.");
    throw error;
  }
  revalidatePath("/admin/products");
  return { success: true };
}
