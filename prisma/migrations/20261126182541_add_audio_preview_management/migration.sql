-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "audioPreviewApprovedAt" TIMESTAMP(3),
ADD COLUMN     "previewGenerationLeaseUntil" TIMESTAMP(3),
ADD COLUMN     "previewGenerationToken" TEXT;
