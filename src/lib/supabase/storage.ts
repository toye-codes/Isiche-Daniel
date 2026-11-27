import "server-only";

import { createStorageAdminClient } from "./privelege";

export const PRODUCT_MEDIA_BUCKET = "product-media";
export const loopAudioObjectPath = (productId: string) =>
  `audio/downloads/${productId}/original`;
export const loopPreviewObjectPath = (productId: string) =>
  `audio/previews/${productId}/preview.mp3`;

// export async function uploadAdminFile(file: File, filePath: string) {

//   const supabase = createStorageAdminClient();

//   const { data, error } = await supabase.storage
//     .from(PRODUCT_MEDIA_BUCKET)
//     .upload(filePath, file, {
//       upsert: false,
//       contentType: file.type || "application/octet-stream",
//     });

//   if (error) {
//     throw new Error(`storage upload failed: ${error.message}`);
//   }

//   return data;
// }



export async function createAdminUploadUrl(filePath: string, options?: { upsert?: boolean }) {
  const supabase = createStorageAdminClient();
  const { data, error } = await supabase.storage
    .from(PRODUCT_MEDIA_BUCKET)
    .createSignedUploadUrl(filePath, { upsert: options?.upsert ?? false });
  if (error) throw new Error(`Failed to create signed URL: ${error.message}`);
  return data;
}
