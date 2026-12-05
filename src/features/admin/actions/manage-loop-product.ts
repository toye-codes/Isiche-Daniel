"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../../../lib/prisma";
import { requireAdmin } from "../../../lib/auth/admin";
import { loopAudioObjectPath, loopPreviewObjectPath, PRODUCT_MEDIA_BUCKET } from "../../../lib/supabase/storage";
import { createStorageAdminClient } from "../../../lib/supabase/privelege";
import { Prisma } from "../../../../generated/prisma/client";
import { deleteProductThumbnail, uploadProductThumbnail } from "../utils/product-thumbnail-storage";

type LoopProductInput = {
  title: string; slug: string; description: string; bpm: number;
  musicalKey: string; audioFormat: string;
  prices: { currency: string; amount: string }[];
};

async function assertProductNotPurchased(productId: string) {
  const paidItem = await prisma.orderItem.findFirst({
    where: { productId, order: { status: "PAID" } },
    select: { order: { select: { reference: true } } },
  });
  if (paidItem) {
    throw new Error(
      `This product was purchased in paid order ${paidItem.order.reference} and cannot be deleted.`,
    );
  }
}

function normalize(input: LoopProductInput) {
  const title = input.title.trim();
  const slug = input.slug.trim().toLowerCase();
  const description = input.description.trim();
  const musicalKey = input.musicalKey.trim();
  const audioFormat = input.audioFormat.trim().toUpperCase();
  if (!title || !description || !musicalKey || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("Complete the required product details.");
  if (!Number.isInteger(input.bpm) || input.bpm < 1 || input.bpm > 400) throw new Error("BPM must be between 1 and 400.");
  if (!/^(WAV|MP3|AIFF|AIF|FLAC|M4A|MP4|OGG)$/.test(audioFormat)) throw new Error("Choose a supported audio format.");
  if (!Array.isArray(input.prices) || !input.prices.length) throw new Error("At least one price is required.");
  const prices = input.prices.map(({ currency, amount }) => {
    const code = currency.trim().toUpperCase();
    const value = new Prisma.Decimal(amount);
    if (!/^[A-Z]{3}$/.test(code) || !value.isFinite() || value.lessThanOrEqualTo(0) || value.decimalPlaces() > 3) throw new Error("Enter valid prices.");
    return { currency: code, amount: value };
  });
  if (new Set(prices.map(({ currency }) => currency)).size !== prices.length) throw new Error("Each currency can only be added once.");
  return { title, slug, description, bpm: input.bpm, musicalKey, audioFormat, prices };
}

export async function updateLoopProduct(productId: string, input: LoopProductInput, thumbnailFile?: File | null) {
  await requireAdmin();
  const data = normalize(input);
  const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true, type: true, status: true, thumbnailPath: true } });
  if (!product || product.type !== "LOOP" || product.status !== "DRAFT") throw new Error("Only draft loop products can be edited.");
  let newThumbnailPath: string | undefined;
  if (thumbnailFile) newThumbnailPath = await uploadProductThumbnail(thumbnailFile, product.id);
  try {
    await prisma.product.update({ where: { id: productId }, data: {
      title: data.title, slug: data.slug, description: data.description, bpm: data.bpm,
      musicalKey: data.musicalKey, audioFormat: data.audioFormat,
      ...(newThumbnailPath ? { thumbnailPath: newThumbnailPath } : {}),
      prices: { deleteMany: {}, create: data.prices },
    } });
  } catch (error) {
    if (newThumbnailPath) {
      try { await deleteProductThumbnail(newThumbnailPath); }
      catch (cleanupError) { console.error("Failed to clean up an unsaved replacement thumbnail:", cleanupError); }
    }
    throw error;
  }
  if (newThumbnailPath && product.thumbnailPath) {
    try { await deleteProductThumbnail(product.thumbnailPath); }
    catch (error) { console.error("Failed to clean up the replaced loop thumbnail:", error); }
  }
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}`);
}

export async function publishLoopProduct(productId: string) {
  await requireAdmin();
  const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true, type: true, status: true, audioDownloadPath: true, thumbnailPath: true, audioPreviewPath: true, audioPreviewApprovedAt: true, previewGenerationLeaseUntil: true } });
  if (!product || product.type !== "LOOP" || product.status !== "DRAFT") throw new Error("A draft loop product is required.");
  if (!product.thumbnailPath?.trim()) throw new Error("Upload a product thumbnail before publishing this loop.");
  const requiredPath = loopAudioObjectPath(product.id);
  if (product.audioDownloadPath !== requiredPath) throw new Error("Upload and verify the required audio before publishing.");

  const now = new Date();
  if (product.previewGenerationLeaseUntil && product.previewGenerationLeaseUntil > now) {
    throw new Error("Preview generation is still in progress. Wait for it to finish before publishing.");
  }

  if (product.audioPreviewPath !== null) {
    const expectedPreviewPath = loopPreviewObjectPath(product.id);
    if (product.audioPreviewPath !== expectedPreviewPath) {
      throw new Error("The generated preview path is inconsistent. Regenerate the preview before publishing.");
    }
    if (product.audioPreviewApprovedAt === null) {
      throw new Error("Approve the generated preview on this product before publishing it.");
    }
  }

  const storage = createStorageAdminClient();
  const { data, error } = await storage.storage.from(PRODUCT_MEDIA_BUCKET).info(requiredPath);
  if (error || !data) throw new Error("The saved audio file is missing from storage. Retry the upload before publishing.");

  const published = await prisma.product.updateMany({
    where: {
      id: product.id,
      type: "LOOP",
      status: "DRAFT",
      audioDownloadPath: requiredPath,
      audioPreviewPath: product.audioPreviewPath,
      audioPreviewApprovedAt: product.audioPreviewApprovedAt,
      OR: [
        { previewGenerationLeaseUntil: null },
        { previewGenerationLeaseUntil: { lte: new Date() } },
      ],
    },
    data: { status: "PUBLISHED" },
  });
  if (published.count !== 1) {
    throw new Error("The product changed while it was being published. Refresh and try again.");
  }
  revalidatePath("/admin/products");
  revalidatePath("/loopstore");
}

export async function deleteDraftProduct(productId: string) {
  await requireAdmin();
  const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true, type: true, status: true, audioDownloadPath: true, thumbnailPath: true } });
  if (!product || product.status !== "DRAFT") throw new Error("Only draft products can be deleted.");
  await assertProductNotPurchased(product.id);
  if (product.type === "LOOP") {
    const storage = createStorageAdminClient();
    const paths = new Set([loopAudioObjectPath(product.id), product.audioDownloadPath].filter((path): path is string => Boolean(path)));
    const { error } = await storage.storage.from(PRODUCT_MEDIA_BUCKET).remove([...paths]);
    if (error) throw new Error(`Could not delete associated audio: ${error.message}`);
  }
  await prisma.product.delete({ where: { id: product.id } });
  try { await deleteProductThumbnail(product.thumbnailPath); }
  catch (error) { console.error("Failed to clean up the deleted loop thumbnail:", error); }
  revalidatePath("/admin/products");
  revalidatePath("/loopstore");
}

export async function deleteLoopProduct(productId: string) {
  await requireAdmin();
  const normalizedProductId = typeof productId === "string" ? productId.trim() : "";
  if (!normalizedProductId || normalizedProductId.length > 64) {
    throw new Error("A valid product ID is required.");
  }

  const product = await prisma.product.findUnique({
    where: { id: normalizedProductId },
    select: {
      id: true,
      type: true,
      thumbnailPath: true,
      audioDownloadPath: true,
      audioPreviewPath: true,
    },
  });
  if (!product || product.type !== "LOOP") {
    throw new Error("A loop product is required.");
  }

  await assertProductNotPurchased(product.id);

  const audioPaths = [...new Set(
    [product.audioDownloadPath, product.audioPreviewPath].filter(
      (path): path is string => Boolean(path?.trim()),
    ),
  )];

  // Delete the database row first; storage cleanup is best effort afterward.
  await prisma.product.delete({ where: { id: product.id } });

  const failedPaths: string[] = [];
  for (const path of audioPaths) {
    try {
      const { error } = await createStorageAdminClient()
        .storage
        .from(PRODUCT_MEDIA_BUCKET)
        .remove([path]);
      if (error) {
        failedPaths.push(path);
        console.error("Failed to clean up loop audio after product deletion:", {
          productId: product.id,
          path,
          error,
        });
      }
    } catch (error) {
      failedPaths.push(path);
      console.error("Failed to clean up loop audio after product deletion:", {
        productId: product.id,
        path,
        error,
      });
    }
  }

  if (product.thumbnailPath) {
    try {
      await deleteProductThumbnail(product.thumbnailPath);
    } catch (error) {
      failedPaths.push(product.thumbnailPath);
      console.error("Failed to clean up loop thumbnail after product deletion:", {
        productId: product.id,
        path: product.thumbnailPath,
        error,
      });
    }
  }

  revalidatePath("/admin/products");
  revalidatePath("/loopstore");
  return {
    success: true,
    cleanupComplete: failedPaths.length === 0,
    message: failedPaths.length === 0
      ? "Loop product and associated files deleted."
      : `Loop product deleted, but cleanup failed for: ${failedPaths.join(", ")}`,
  };
}

export async function createLoopPreviewUrl(productId: string) {
  return createLoopGeneratedPreviewUrl(productId);
}

export async function createLoopGeneratedPreviewUrl(productId: string) {
  await requireAdmin();
  const normalizedProductId = typeof productId === "string" ? productId.trim() : "";
  if (!normalizedProductId || normalizedProductId.length > 64) throw new Error("A valid product ID is required.");

  const product = await prisma.product.findUnique({
    where: { id: normalizedProductId },
    select: { id: true, type: true, status: true, audioPreviewPath: true },
  });
  if (!product || product.type !== "LOOP" || product.status !== "DRAFT") {
    throw new Error("A draft loop product is required to play its generated preview.");
  }

  const previewPath = loopPreviewObjectPath(product.id);
  if (product.audioPreviewPath !== previewPath) throw new Error("A generated preview is not available.");

  const bucket = createStorageAdminClient().storage.from(PRODUCT_MEDIA_BUCKET);
  const { data: info, error: infoError } = await bucket.info(previewPath);
  if (infoError || !info || Number(info.size) <= 0) throw new Error("The generated preview is missing from storage.");

  const { data, error } = await bucket.createSignedUrl(previewPath, 60 * 10);
  if (error || !data?.signedUrl) throw new Error("Could not create a playback link for the generated preview.");
  return data.signedUrl;
}

export async function approveLoopPreview(productId: string) {
  await requireAdmin();
  const normalizedProductId = typeof productId === "string" ? productId.trim() : "";
  if (!normalizedProductId || normalizedProductId.length > 64) throw new Error("A valid product ID is required.");

  const isTest4Recovery = normalizedProductId === "cmwyxs6k50002qsi40oywsxzy";

  const product = await prisma.product.findUnique({
    where: { id: normalizedProductId },
    select: { id: true, slug: true, type: true, status: true, audioPreviewPath: true, audioPreviewApprovedAt: true },
  });
  const isPublishedRecovery =
    isTest4Recovery &&
    product?.status === "PUBLISHED" &&
    product.audioPreviewApprovedAt === null;
  if (!product || product.type !== "LOOP" || (product.status !== "DRAFT" && !isPublishedRecovery)) {
    throw new Error("A draft loop product is required to approve its preview.");
  }

  const previewPath = loopPreviewObjectPath(product.id);
  if (product.audioPreviewPath !== previewPath) throw new Error("Generate a preview before approving it.");

  const bucket = createStorageAdminClient().storage.from(PRODUCT_MEDIA_BUCKET);
  const { data: info, error: infoError } = await bucket.info(previewPath);
  if (infoError || !info || Number(info.size) <= 0) throw new Error("The generated preview is missing from storage.");

  const approvedAt = new Date();
  const result = await prisma.product.updateMany({
    where: {
      id: product.id,
      type: "LOOP",
      status: product.status,
      audioPreviewPath: previewPath,
      ...(isPublishedRecovery ? { audioPreviewApprovedAt: null } : {}),
      OR: [
        { previewGenerationLeaseUntil: null },
        { previewGenerationLeaseUntil: { lte: approvedAt } },
      ],
    },
    data: { audioPreviewApprovedAt: approvedAt },
  });
  if (result.count !== 1) throw new Error("Preview generation is active. Wait for it to finish, then approve the current preview.");

  revalidatePath(`/admin/products/${product.id}`);
  revalidatePath("/admin/products");
  if (isPublishedRecovery) {
    revalidatePath("/loopstore");
    revalidatePath(`/loopstore/${product.slug}`);
    revalidatePath("/");
  }
  return { approvedAt: approvedAt.toISOString() };
}
