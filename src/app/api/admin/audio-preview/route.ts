import { randomUUID } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { createStorageAdminClient } from "@/lib/supabase/privelege";

import {
  loopAudioObjectPath,
  loopPreviewObjectPath,
  PRODUCT_MEDIA_BUCKET,
} from "@/lib/supabase/storage";

import { generateAudioPreview } from "@/features/audio-processing/ffmpeg/generate-preview";
import { probeAudioDuration } from "@/features/audio-processing/ffmpeg/ffmpeg-runner";

import {
  DEFAULT_PREVIEW_SECONDS,
  isAudioSizeAllowed,
  validateAudioDuration,
  validatePreviewSettings,
} from "@/features/audio-processing/audio-validation";

export const runtime = "nodejs";
export const maxDuration = 300;
const PREVIEW_GENERATION_LEASE_MS = maxDuration * 2 * 1000;

function jsonError(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

export async function POST(request: Request) {
  let tempDir: string | undefined;
  let claimProductId: string | undefined;
  let claimToken: string | undefined;

  try {
    // 1. Authenticate administrator
    const authClient = await createClient();
    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser();

    if (authError || !user) {
      return jsonError("Authentication required.", 401);
    }

    const admin = await prisma.admin.findUnique({
      where: { supabaseUserId: user.id },
      select: { id: true },
    });

    if (!admin) {
      return jsonError("Administrator access is required.", 403);
    }

    // 2. Validate request
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return jsonError("A valid JSON request is required.", 400);
    }

    const productId = body.productId;

    const previewStartSeconds =
      body.previewStartSeconds === undefined
        ? 0
        : Number(body.previewStartSeconds);

    const previewDurationSeconds =
      body.previewDurationSeconds === undefined
        ? DEFAULT_PREVIEW_SECONDS
        : Number(body.previewDurationSeconds);
    const forceRegenerate = body.forceRegenerate === true;

    if (body.forceRegenerate !== undefined && typeof body.forceRegenerate !== "boolean") {
      return jsonError("forceRegenerate must be a boolean.", 400);
    }

    if (
      typeof productId !== "string" ||
      !productId.trim() ||
      productId.length > 64
    ) {
      return jsonError("A valid product ID is required.", 400);
    }

    const settingsError = validatePreviewSettings(
      previewStartSeconds,
      previewDurationSeconds,
    );

    if (settingsError) {
      return jsonError(settingsError, 400);
    }

    const normalizedId = productId.trim();

    // 3. Verify product and original audio path
    const product = await prisma.product.findUnique({
      where: { id: normalizedId },
      select: {
        id: true,
        type: true,
        status: true,
        audioDownloadPath: true,
      },
    });

    if (!product) {
      return jsonError("Product not found.", 404);
    }

    if (product.type !== "LOOP" || product.status !== "DRAFT") {
      return jsonError("A draft loop product is required.", 409);
    }

    const originalPath = loopAudioObjectPath(product.id);
    const previewPath = loopPreviewObjectPath(product.id);

    if (product.audioDownloadPath !== originalPath) {
      return jsonError("The original audio has not been verified.", 409);
    }

    // One atomic row update claims this product across all application instances.
    // The lease is twice maxDuration: 10 minutes for the current 300-second route.
    const claimedAt = new Date();
    const leaseUntil = new Date(claimedAt.getTime() + PREVIEW_GENERATION_LEASE_MS);
    const candidateClaimToken = randomUUID();
    const claim = await prisma.product.updateMany({
      where: {
        id: product.id,
        type: "LOOP",
        status: "DRAFT",
        OR: [
          { previewGenerationLeaseUntil: null },
          { previewGenerationLeaseUntil: { lte: claimedAt } },
        ],
      },
      data: {
        previewGenerationToken: candidateClaimToken,
        previewGenerationLeaseUntil: leaseUntil,
      },
    });

    if (claim.count !== 1) {
      return jsonError("Preview generation is already in progress for this product. Try again shortly.", 409);
    }
    claimProductId = product.id;
    claimToken = candidateClaimToken;

    const storage = createStorageAdminClient();
    const bucket = storage.storage.from(PRODUCT_MEDIA_BUCKET);

    const currentPreview = await prisma.product.findUnique({
      where: { id: product.id },
      select: {
        audioPreviewPath: true,
        previewStartSeconds: true,
        previewDurationSeconds: true,
      },
    });

    if (!currentPreview) {
      return jsonError("Product not found.", 404);
    }

    // 4. Reuse an already generated preview when settings match
    const existingPreview = await bucket.info(previewPath);

    const settingsMatch =
      Number(currentPreview.previewStartSeconds) === previewStartSeconds &&
      Number(currentPreview.previewDurationSeconds) === previewDurationSeconds;

    if (
      currentPreview.audioPreviewPath === previewPath &&
      settingsMatch &&
      !forceRegenerate &&
      !existingPreview.error &&
      Number(existingPreview.data?.size) > 0
    ) {
      return NextResponse.json({ success: true, reused: true });
    }

    // 5. Verify original audio exists and is within the size limit
    const originalInfo = await bucket.info(originalPath);

    if (originalInfo.error || !originalInfo.data) {
      return jsonError("Original audio was not found in storage.", 422);
    }

    if (!isAudioSizeAllowed(Number(originalInfo.data.size))) {
      return jsonError(
        "Original audio must be a non-empty file no larger than 50 MB.",
        413,
      );
    }

    // 6. Download original audio
    const { data: original, error: downloadError } =
      await bucket.download(originalPath);

    if (downloadError || !original) {
      throw new Error(
        `Could not download original audio: ${downloadError?.message ?? "Unknown storage error"}`,
      );
    }

    if (!isAudioSizeAllowed(original.size)) {
      return jsonError(
        "Original audio must be a non-empty file no larger than 50 MB.",
        413,
      );
    }

    // 7. Create temporary files
    tempDir = await mkdtemp(path.join(os.tmpdir(), "loop-preview-"));

    const inputPath = path.join(tempDir, `${randomUUID()}.audio`);
    const outputPath = path.join(tempDir, `${randomUUID()}.mp3`);

    await writeFile(inputPath, Buffer.from(await original.arrayBuffer()));

    // 8. Probe audio duration
    let duration: number;

    try {
      duration = await probeAudioDuration(inputPath);
    } catch (error) {
      console.error("FFmpeg audio probe failed:", error);

      return jsonError(
        error instanceof Error
          ? `Could not read the uploaded audio: ${error.message}`
          : "Could not read the uploaded audio.",
        422,
      );
    }

    const durationError = validateAudioDuration(
      duration,
      previewStartSeconds,
      previewDurationSeconds,
    );

    if (durationError) {
      return jsonError(durationError, 422);
    }

    // 9. Generate preview
    await generateAudioPreview({
      inputPath,
      outputPath,
      startSeconds: previewStartSeconds,
      durationSeconds: previewDurationSeconds,
    });

    const preview = await readFile(outputPath);

    if (!preview.length) {
      throw new Error("FFmpeg generated an empty preview.");
    }

    const activeClaim = await prisma.product.findFirst({
      where: {
        id: product.id,
        previewGenerationToken: candidateClaimToken,
        previewGenerationLeaseUntil: { gt: new Date() },
      },
      select: { id: true },
    });
    if (!activeClaim) throw new Error("Preview generation claim expired before the preview could be saved. Retry generation.");

    const invalidatedApproval = await prisma.product.updateMany({
      where: {
        id: product.id,
        previewGenerationToken: candidateClaimToken,
        previewGenerationLeaseUntil: { gt: new Date() },
      },
      data: { audioPreviewApprovedAt: null },
    });
    if (invalidatedApproval.count !== 1) {
      throw new Error("Preview generation claim expired before the preview could be saved. Retry generation.");
    }

    // 10. Upload preview to Supabase
    const { error: uploadError } = await bucket.upload(previewPath, preview, {
      upsert: true,
      contentType: "audio/mpeg",
      cacheControl: "3600",
    });

    if (uploadError) {
      throw new Error(`Could not save preview: ${uploadError.message}`);
    }

    // 11. Save preview metadata
    const saved = await prisma.product.updateMany({
      where: {
        id: product.id,
        previewGenerationToken: candidateClaimToken,
        previewGenerationLeaseUntil: { gt: new Date() },
      },
      data: {
        audioPreviewPath: previewPath,
        previewStartSeconds,
        previewDurationSeconds,
        audioPreviewApprovedAt: null,
        previewGenerationToken: null,
        previewGenerationLeaseUntil: null,
      },
    });
    if (saved.count !== 1) {
      throw new Error("Preview generation claim expired before metadata could be saved. Retry generation.");
    }
    claimToken = undefined;

    return NextResponse.json({
      success: true,
      reused: false,
    });
  } catch (error) {
    console.error("Preview generation failed:", error);

    return jsonError(
      error instanceof Error ? error.message : "Preview generation failed.",
      500,
    );
  } finally {
    if (tempDir) {
      try {
        await rm(tempDir, { recursive: true, force: true });
      } catch (cleanupError) {
        console.error("Preview temporary-file cleanup failed:", cleanupError);
      }
    }
    if (claimToken) {
      try {
        await prisma.product.updateMany({
          where: { id: claimProductId, previewGenerationToken: claimToken },
          data: { previewGenerationToken: null, previewGenerationLeaseUntil: null },
        });
      } catch (releaseError) {
        console.error("Preview generation claim release failed:", releaseError);
      }
    }
  }
}
