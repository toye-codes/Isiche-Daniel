import "server-only";

import { randomUUID } from "node:crypto";
import { createStorageAdminClient } from "@/lib/supabase/privelege";

export const PRODUCT_THUMBNAILS_BUCKET = "product-thumbnails";
export const MAX_PRODUCT_THUMBNAIL_BYTES = 5 * 1024 * 1024;

const MIME_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

type SupportedThumbnailMime = keyof typeof MIME_EXTENSIONS;

function isSupportedMimeType(type: string): type is SupportedThumbnailMime {
  return Object.hasOwn(MIME_EXTENSIONS, type);
}

export async function uploadProductThumbnail(file: File, productId: string): Promise<string> {
  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(productId)) {
    throw new Error("A valid product ID is required for the thumbnail upload.");
  }
  if (!isSupportedMimeType(file.type)) {
    throw new Error("Choose a JPEG, PNG, or WebP thumbnail.");
  }
  if (file.size <= 0 || file.size > MAX_PRODUCT_THUMBNAIL_BYTES) {
    throw new Error("Thumbnail images must be no larger than 5 MiB.");
  }

  const extension = MIME_EXTENSIONS[file.type];
  const path = `loops/${productId}/${randomUUID()}.${extension}`;
  const { error } = await createStorageAdminClient()
    .storage
    .from(PRODUCT_THUMBNAILS_BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });

  if (error) throw new Error(`Thumbnail upload failed: ${error.message}`);
  return path;
}

export async function deleteProductThumbnail(path: string | null | undefined): Promise<void> {
  if (!path?.trim()) return;
  if (!/^loops\/[a-zA-Z0-9_-]{1,64}\/[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(path)) {
    throw new Error("Refusing to delete an invalid product thumbnail path.");
  }
  const { error } = await createStorageAdminClient()
    .storage
    .from(PRODUCT_THUMBNAILS_BUCKET)
    .remove([path]);
  if (error) throw new Error(`Thumbnail cleanup failed: ${error.message}`);
}

export function getProductThumbnailPublicUrl(path: string | null | undefined): string | null {
  if (!path?.trim()) return null;
  const { data } = createStorageAdminClient()
    .storage
    .from(PRODUCT_THUMBNAILS_BUCKET)
    .getPublicUrl(path);
  return data.publicUrl;
}
