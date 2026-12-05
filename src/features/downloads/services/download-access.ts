import "server-only";

import { createHash, randomBytes } from "node:crypto";

import { Prisma } from "../../../../generated/prisma/client";
import type { ProductType } from "../../../../generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { createStorageAdminClient } from "@/lib/supabase/privelege";
import {
  loopAudioObjectPath,
  PRODUCT_MEDIA_BUCKET,
} from "@/lib/supabase/storage";

const DOWNLOAD_TOKEN_BYTES = 32;
const DOWNLOAD_TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/;
const DOWNLOAD_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const SIGNED_DOWNLOAD_URL_LIFETIME_SECONDS = 5 * 60;

export type DownloadableOrderItem = {
  productType: ProductType;
  productId: string | null;
  downloadPathSnapshot: string | null;
  fileName: string | null;
  product: { id: string; type: ProductType } | null;
};

type TokenOrderItem = DownloadableOrderItem & {
  id: string;
  productName: string;
};

type TokenOrder = {
  orderId: string;
  orderReference: string;
  expiresAt: Date;
  items: TokenOrderItem[];
};

export type DownloadAccessItem = {
  id: string;
  productName: string;
  fileName: string | null;
  available: boolean;
};

export type DownloadAccess = {
  orderReference: string;
  expiresAt: Date;
  items: DownloadAccessItem[];
};

export type IssuedDownloadToken = {
  rawToken: string;
  expiresAt: Date;
};

export type IssuedReplacementDownloadToken = IssuedDownloadToken & {
  tokenId: string;
};

export type SignedDownloadResult =
  | { status: "ok"; url: string }
  | { status: "not_found" }
  | { status: "unavailable" }
  | { status: "temporary" };

export function hashDownloadToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

function generateRawDownloadToken(): string {
  return randomBytes(DOWNLOAD_TOKEN_BYTES).toString("base64url");
}

function sanitizeDownloadFileName(fileName: string): string {
  const cleaned = fileName
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[\\/:*?"<>|]/g, "-")
    .trim();

  return (cleaned || "download").slice(0, 180);
}

export function isDownloadableOrderItem(
  item: DownloadableOrderItem,
): boolean {
  if (
    !item.productId ||
    !item.product ||
    item.product.type !== "LOOP" ||
    item.productType !== "LOOP"
  ) {
    return false;
  }

  if (!item.downloadPathSnapshot || !item.fileName?.trim()) {
    return false;
  }

  return item.downloadPathSnapshot === loopAudioObjectPath(item.productId);
}

function isStorageNotFoundError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;

  const candidate = error as {
    status?: unknown;
    statusCode?: unknown;
    code?: unknown;
    message?: unknown;
  };

  return (
    candidate.status === 404 ||
    candidate.statusCode === "404" ||
    candidate.code === "NoSuchKey" ||
    candidate.code === "NotFound" ||
    (typeof candidate.message === "string" &&
      /not found|no such key/i.test(candidate.message))
  );
}

async function loadTokenOrder(rawToken: string): Promise<TokenOrder | null> {
  if (typeof rawToken !== "string") return null;

  const normalizedToken = rawToken.trim();
  if (!DOWNLOAD_TOKEN_PATTERN.test(normalizedToken)) return null;

  const token = await prisma.downloadToken.findUnique({
    where: { tokenHash: hashDownloadToken(normalizedToken) },
    select: {
      orderId: true,
      expiresAt: true,
      revokedAt: true,
      order: {
        select: {
          reference: true,
          status: true,
          items: {
            orderBy: { createdAt: "asc" },
            select: {
              id: true,
              productName: true,
              productType: true,
              productId: true,
              downloadPathSnapshot: true,
              fileName: true,
              product: { select: { id: true, type: true } },
            },
          },
        },
      },
    },
  });

  if (!token) return null;

  const now = new Date();
  if (token.revokedAt !== null || token.expiresAt <= now) return null;
  if (token.order.status !== "PAID") return null;

  return {
    orderId: token.orderId,
    orderReference: token.order.reference,
    expiresAt: token.expiresAt,
    items: token.order.items,
  };
}

export async function createDownloadToken(
  orderId: string,
): Promise<IssuedDownloadToken> {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { id: true, status: true },
  });

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.status !== "PAID") {
    throw new Error("Download links are only available for paid orders");
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + DOWNLOAD_TOKEN_TTL_MS);
  const rawToken = generateRawDownloadToken();
  const tokenHash = hashDownloadToken(rawToken);

  await prisma.$transaction(
    async (tx) => {
      await tx.downloadToken.updateMany({
        where: {
          orderId,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: { revokedAt: now },
      });

      await tx.downloadToken.create({
        data: {
          orderId,
          tokenHash,
          expiresAt,
          createdAt: now,
        },
      });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );

  return { rawToken, expiresAt };
}

export async function createReplacementDownloadToken(
  orderId: string,
): Promise<IssuedReplacementDownloadToken> {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + DOWNLOAD_TOKEN_TTL_MS);
  const rawToken = generateRawDownloadToken();
  const tokenHash = hashDownloadToken(rawToken);

  const token = await prisma.$transaction(
    async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        select: { status: true },
      });

      if (!order) {
        throw new Error("Order not found");
      }

      if (order.status !== "PAID") {
        throw new Error("Download links are only available for paid orders");
      }

      return tx.downloadToken.create({
        data: {
          orderId,
          tokenHash,
          expiresAt,
          createdAt: now,
        },
        select: { id: true },
      });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );

  return { rawToken, expiresAt, tokenId: token.id };
}

export async function revokeReplacedDownloadTokens(
  tx: Prisma.TransactionClient,
  orderId: string,
  keepTokenId: string,
  now: Date,
): Promise<number> {
  const result = await tx.downloadToken.updateMany({
    where: {
      orderId,
      id: { not: keepTokenId },
      revokedAt: null,
      expiresAt: { gt: now },
    },
    data: { revokedAt: now },
  });

  return result.count;
}

export async function resolveDownloadAccess(
  rawToken: string,
): Promise<DownloadAccess | null> {
  const tokenOrder = await loadTokenOrder(rawToken);
  if (!tokenOrder) return null;

  return {
    orderReference: tokenOrder.orderReference,
    expiresAt: tokenOrder.expiresAt,
    items: tokenOrder.items.map((item) => ({
      id: item.id,
      productName: item.productName,
      fileName: item.fileName,
      available: isDownloadableOrderItem(item),
    })),
  };
}

export async function createSignedDownloadUrl(
  rawToken: string,
  itemId: string,
): Promise<SignedDownloadResult> {
  const requestedItemId = typeof itemId === "string" ? itemId.trim() : "";
  if (!requestedItemId || requestedItemId.length > 64) {
    return { status: "not_found" };
  }

  try {
    const tokenOrder = await loadTokenOrder(rawToken);
    if (!tokenOrder) return { status: "not_found" };

    const item = tokenOrder.items.find(
      (candidate) => candidate.id === requestedItemId,
    );
    if (!item) return { status: "not_found" };
    if (
      !isDownloadableOrderItem(item) ||
      !item.productId ||
      !item.fileName
    ) {
      return { status: "unavailable" };
    }

    const originalPath = loopAudioObjectPath(item.productId);
    const bucket = createStorageAdminClient().storage.from(
      PRODUCT_MEDIA_BUCKET,
    );

    const { data: info, error: infoError } = await bucket.info(originalPath);
    if (infoError) {
      return {
        status: isStorageNotFoundError(infoError) ? "unavailable" : "temporary",
      };
    }

    if (!info || Number(info.size) <= 0) {
      return { status: "unavailable" };
    }

    const { data, error } = await bucket.createSignedUrl(
      originalPath,
      SIGNED_DOWNLOAD_URL_LIFETIME_SECONDS,
      { download: sanitizeDownloadFileName(item.fileName) },
    );

    if (error || !data?.signedUrl) {
      console.error("Download URL generation failed.");
      return { status: "temporary" };
    }

    return { status: "ok", url: data.signedUrl };
  } catch {
    console.error("Download URL generation failed.");
    return { status: "temporary" };
  }
}
