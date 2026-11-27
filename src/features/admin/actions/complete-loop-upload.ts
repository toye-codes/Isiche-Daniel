"use server";

import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth/admin";
import {
  loopAudioObjectPath,
  PRODUCT_MEDIA_BUCKET,
} from "../../../lib/supabase/storage";
import { createStorageAdminClient } from "../../../lib/supabase/privelege";
import { isAudioSizeAllowed } from "../../audio-processing/audio-validation";

export async function completeLoopUpload(productId: string) {
  await requireAdmin();
  const normalizedProductId =
    typeof productId === "string" ? productId.trim() : "";
  if (!normalizedProductId) throw new Error("Product ID is required.");

  const product = await prisma.product.findUnique({
    where: { id: normalizedProductId },
    select: { id: true, type: true, status: true },
  });
  if (!product || product.type !== "LOOP" || product.status !== "DRAFT") {
    throw new Error(
      "A draft loop product is required to complete this upload.",
    );
  }

  const filePath = loopAudioObjectPath(product.id);
  const supabase = createStorageAdminClient();
  const { data, error } = await supabase.storage
    .from(PRODUCT_MEDIA_BUCKET)
    .info(filePath);
  if (error || !data)
    throw new Error("Uploaded audio file could not be found in storage.");

  const size = Number(data.size);
  if (!isAudioSizeAllowed(size)) {
    throw new Error("Audio must be a non-empty file no larger than 50 MB.");
  }

  await prisma.product.update({
    where: { id: product.id },
    data: { audioDownloadPath: filePath },
  });
  return { success: true };
}
