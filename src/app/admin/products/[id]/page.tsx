import { ProductEditorPage } from "@/features/admin";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/admin";
import { loopAudioObjectPath, loopPreviewObjectPath, PRODUCT_MEDIA_BUCKET } from "@/lib/supabase/storage";
import { createStorageAdminClient } from "@/lib/supabase/privelege";
import { isAudioSizeAllowed } from "@/features/audio-processing/audio-validation";
import { getProductThumbnailPublicUrl } from "@/features/admin/utils/product-thumbnail-storage";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id }, include: { prices: { orderBy: { currency: "asc" } } } });
  if (!product) notFound();

  let originalAudioUploaded = false;
  let generatedPreviewAvailable = false;
  if (product.type === "LOOP") {
    const bucket = createStorageAdminClient().storage.from(PRODUCT_MEDIA_BUCKET);
    const originalPath = loopAudioObjectPath(product.id);
    if (product.audioDownloadPath === originalPath) {
      const { data, error } = await bucket.info(originalPath);
      originalAudioUploaded = !error && Boolean(data) && isAudioSizeAllowed(Number(data?.size));
    }

    const previewPath = loopPreviewObjectPath(product.id);
    if (product.audioPreviewPath === previewPath) {
      const { data, error } = await bucket.info(previewPath);
      generatedPreviewAvailable = !error && Boolean(data) && Number(data?.size) > 0;
    }
  }

  return <ProductEditorPage id={id} product={{
    id: product.id, type: product.type, title: product.title, slug: product.slug,
    description: product.description, bpm: product.bpm, musicalKey: product.musicalKey,
    audioFormat: product.audioFormat, prices: product.prices.map(({ currency, amount }) => ({ currency, amount: amount.toString() })),
    thumbnailUrl: product.type === "LOOP" ? getProductThumbnailPublicUrl(product.thumbnailPath) : null,
    audioPreview: {
      originalAudioUploaded,
      generatedPreviewAvailable,
      previewStartSeconds: product.previewStartSeconds?.toNumber() ?? null,
      previewDurationSeconds: product.previewDurationSeconds?.toNumber() ?? null,
      approvedAt: generatedPreviewAvailable ? product.audioPreviewApprovedAt?.toISOString() ?? null : null,
    },
  }} />;
}
