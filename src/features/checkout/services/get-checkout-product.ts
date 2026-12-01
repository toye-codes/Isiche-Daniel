import "server-only";

import fallbackArtwork from "@/images/hero_image_1.png";
import { prisma } from "@/lib/prisma";
import { getProductThumbnailPublicUrl } from "@/features/admin/utils/product-thumbnail-storage";
import type { CheckoutProductSummary } from "../types/checkout";

const checkoutProductWhere = {
  type: "LOOP" as const,
  status: "PUBLISHED" as const,
};

export async function getCheckoutProduct(productId: string): Promise<CheckoutProductSummary | null> {
  const product = await prisma.product.findFirst({
    where: { ...checkoutProductWhere, id: productId },
    select: {
      id: true,
      slug: true,
      title: true,
      type: true,
      thumbnailPath: true,
      prices: {
        where: { currency: "NGN" },
        select: { amount: true },
        take: 1,
      },
    },
  });

  if (!product || product.type !== "LOOP") return null;
  const price = product.prices[0]?.amount;
  if (!price || !price.isFinite() || price.lessThanOrEqualTo(0)) return null;

  const validThumbnailPath = product.thumbnailPath &&
    new RegExp(`^loops/${product.id}/[0-9a-f-]{36}\\.(jpg|png|webp)$`, "i").test(product.thumbnailPath)
    ? product.thumbnailPath
    : null;

  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    productType: product.type,
    artwork: getProductThumbnailPublicUrl(validThumbnailPath) ?? fallbackArtwork,
    currency: "NGN",
    unitPrice: price.toString(),
  };
}
