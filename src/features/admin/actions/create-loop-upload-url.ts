"use server";

import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth/admin";
import { createAdminUploadUrl, loopAudioObjectPath } from "../../../lib/supabase/storage";

export async function createLoopUploadUrl(productId: string) {
  await requireAdmin();
  const normalizedProductId = typeof productId === "string" ? productId.trim() : "";
  if (!normalizedProductId) {
    throw new Error("Product ID is required.");
  }
  const product = await prisma.product.findUnique({
    where: { id: normalizedProductId },
    select: { id: true, type: true, status: true },
  });
  if (!product || product.type !== "LOOP" || product.status !== "DRAFT") {
    throw new Error("A draft loop product is required for an audio upload.");
  }
  const path = loopAudioObjectPath(product.id);
  const signedUpload = await createAdminUploadUrl(path, { upsert: false });
  return { path, token: signedUpload.token };
}
