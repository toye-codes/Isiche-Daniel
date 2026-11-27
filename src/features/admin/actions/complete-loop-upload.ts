"use server";

import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth/admin";
import {
  loopAudioObjectPath,
  PRODUCT_MEDIA_BUCKET,
} from "../../../lib/supabase/storage";
import { createStorageAdminClient } from "../../../lib/supabase/privelege";
import {
  isAudioSizeAllowed,
  validateAudioDuration,
} from "../../audio-processing/audio-validation";
import { probeAudioDuration } from "../../audio-processing/ffmpeg/ffmpeg-runner";
import { randomUUID } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export async function completeLoopUpload(productId: string) {
  let tempDir: string | undefined;

  try {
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

    const { data: original, error: downloadError } = await supabase.storage
      .from(PRODUCT_MEDIA_BUCKET)
      .download(filePath);
    if (downloadError || !original) {
      throw new Error(
        `Could not download uploaded audio for verification: ${downloadError?.message ?? "Unknown storage error"}`,
      );
    }

    if (!isAudioSizeAllowed(original.size)) {
      throw new Error("Audio must be a non-empty file no larger than 50 MB.");
    }

    tempDir = await mkdtemp(path.join(os.tmpdir(), "loop-upload-"));
    const inputPath = path.join(tempDir, `${randomUUID()}.audio`);
    await writeFile(inputPath, Buffer.from(await original.arrayBuffer()));

    let duration: number;
    try {
      duration = await probeAudioDuration(inputPath);
    } catch (error) {
      const detail = error instanceof Error ? ` ${error.message}` : "";
      throw new Error(`Could not read the uploaded audio duration.${detail}`);
    }

    const durationError = validateAudioDuration(duration, 0, 0);
    if (durationError) throw new Error(durationError);

    // The Prisma field stores whole seconds; round up so a short valid file is
    // never persisted as zero seconds.
    const durationSeconds = Math.ceil(duration);

    await prisma.product.update({
      where: { id: product.id },
      data: { audioDownloadPath: filePath, durationSeconds },
    });
    return { success: true };
  } finally {
    if (tempDir) {
      try {
        await rm(tempDir, { recursive: true, force: true });
      } catch (cleanupError) {
        console.error("Loop upload temporary-file cleanup failed:", cleanupError);
      }
    }
  }
}
