"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/admin";
import {
  deleteProductThumbnail,
  uploadProductThumbnail,
} from "../utils/product-thumbnail-storage";

export async function saveLoopThumbnail(productId: string, file: File) {
  await requireAdmin();
  if (!(file instanceof File)) throw new Error("Choose a thumbnail image.");

  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true, type: true, status: true, thumbnailPath: true },
  });
  if (!product || product.type !== "LOOP" || product.status !== "DRAFT") {
    throw new Error("A draft loop product is required to save a thumbnail.");
  }

  const newPath = await uploadProductThumbnail(file, product.id);
  try {
    await prisma.product.update({
      where: { id: product.id },
      data: { thumbnailPath: newPath },
    });
  } catch (error) {
    try {
      await deleteProductThumbnail(newPath);
    } catch (cleanupError) {
      console.error("Failed to clean up an unsaved loop thumbnail:", cleanupError);
    }
    throw error;
  }

  if (product.thumbnailPath && product.thumbnailPath !== newPath) {
    try {
      await deleteProductThumbnail(product.thumbnailPath);
    } catch (error) {
      console.error("Failed to clean up the replaced loop thumbnail:", error);
    }
  }

  revalidatePath(`/admin/products/${product.id}`);
  revalidatePath("/admin/products");
  return { path: newPath };
}
