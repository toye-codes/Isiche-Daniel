import "server-only";

import fallbackArtwork from "@/images/hero_image_1.png";
import { prisma } from "@/lib/prisma";
import { loopPreviewObjectPath } from "@/lib/supabase/storage";
import { extractProductIdSuffix, productSegmentMatches, slugifyProductName } from "@/lib/product-url";
import { getProductThumbnailPublicUrl } from "@/features/admin/utils/product-thumbnail-storage";
import type { LoopArtworkTone, LoopProduct } from "../types/loop";

const publishedLoopWhere = { type: "LOOP" as const, status: "PUBLISHED" as const };
const featuredTones: LoopArtworkTone[] = ["dark", "light", "copper"];

function toneForName(name: string): LoopArtworkTone {
  const hash = [...name].reduce((value, character) => value + character.charCodeAt(0), 0);
  return featuredTones[hash % featuredTones.length];
}

function formatDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds) || seconds < 0) return "—";
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function toLoopProduct(product: {
  id: string;
  title: string;
  description: string;
  bpm: number | null;
  musicalKey: string | null;
  audioFormat: string | null;
  durationSeconds: number | null;
  thumbnailPath: string | null;
  audioPreviewPath: string | null;
  audioPreviewApprovedAt: Date | null;
  prices: { amount: { toNumber(): number } }[];
}): LoopProduct {
  const amount = product.prices[0]?.amount.toNumber();
  const price = amount !== undefined && Number.isFinite(amount) ? amount : null;
  const validThumbnailPath = product.thumbnailPath &&
    new RegExp(`^loops/${product.id}/[0-9a-f-]{36}\\.(jpg|png|webp)$`, "i").test(product.thumbnailPath)
    ? product.thumbnailPath
    : null;

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    bpm: product.bpm,
    key: product.musicalKey,
    format: product.audioFormat,
    duration: formatDuration(product.durationSeconds),
    artwork: getProductThumbnailPublicUrl(validThumbnailPath) ?? fallbackArtwork,
    price,
    previewAvailable:
      product.audioPreviewApprovedAt !== null &&
      product.audioPreviewPath === loopPreviewObjectPath(product.id),
    artworkTone: toneForName(slugifyProductName(product.title)),
  };
}

const loopCatalogSelect = {
  id: true,
  title: true,
  description: true,
  bpm: true,
  musicalKey: true,
  audioFormat: true,
  durationSeconds: true,
  thumbnailPath: true,
  audioPreviewPath: true,
  audioPreviewApprovedAt: true,
  prices: {
    where: { currency: "NGN" },
    select: { amount: true },
    take: 1,
  },
} as const;

export async function getPublishedLoops(take?: number): Promise<LoopProduct[]> {
  const products = await prisma.product.findMany({
    where: publishedLoopWhere,
    select: loopCatalogSelect,
    orderBy: { createdAt: "desc" },
    ...(take === undefined ? {} : { take }),
  });
  return products.map(toLoopProduct);
}

export async function getPublishedLoopBySegment(segment: string): Promise<LoopProduct | null> {
  const suffix = extractProductIdSuffix(segment);
  if (!suffix) return null;

  const candidates = await prisma.product.findMany({
    where: { ...publishedLoopWhere, id: { endsWith: suffix } },
    select: loopCatalogSelect,
  });
  if (candidates.length === 0) return null;

  const match =
    candidates.find((product) => productSegmentMatches(segment, product.title, product.id)) ??
    (candidates.length === 1 ? candidates[0] : null);
  return match ? toLoopProduct(match) : null;
}

export async function getRelatedPublishedLoops(productId: string, take = 3): Promise<LoopProduct[]> {
  const products = await prisma.product.findMany({
    where: { ...publishedLoopWhere, id: { not: productId } },
    select: loopCatalogSelect,
    orderBy: { createdAt: "desc" },
    take,
  });
  return products.map(toLoopProduct);
}
