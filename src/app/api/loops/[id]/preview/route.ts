import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { createStorageAdminClient } from "@/lib/supabase/privelege";
import {
  loopPreviewObjectPath,
  PRODUCT_MEDIA_BUCKET,
} from "@/lib/supabase/storage";

export const runtime = "nodejs";

const SIGNED_URL_LIFETIME_SECONDS = 5 * 60;
const unavailableResponse = () =>
  NextResponse.json(
    { error: "Preview unavailable." },
    {
      status: 404,
      headers: { "Cache-Control": "private, no-store, max-age=0" },
    },
  );

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const productId = typeof id === "string" ? id.trim() : "";
  if (!productId || productId.length > 64) return unavailableResponse();

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: {
        id: true,
        type: true,
        status: true,
        audioPreviewPath: true,
        audioPreviewApprovedAt: true,
      },
    });

    if (
      !product ||
      product.type !== "LOOP" ||
      product.status !== "PUBLISHED" ||
      product.audioPreviewApprovedAt === null
    ) {
      return unavailableResponse();
    }

    const previewPath = loopPreviewObjectPath(product.id);
    if (product.audioPreviewPath !== previewPath) return unavailableResponse();

    const bucket = createStorageAdminClient().storage.from(PRODUCT_MEDIA_BUCKET);
    const { data: info, error: infoError } = await bucket.info(previewPath);
    if (infoError || !info || Number(info.size) <= 0) {
      return unavailableResponse();
    }

    const { data, error } = await bucket.createSignedUrl(
      previewPath,
      SIGNED_URL_LIFETIME_SECONDS,
    );
    if (error || !data?.signedUrl) {
      return NextResponse.json(
        { error: "Preview is temporarily unavailable." },
        {
          status: 503,
          headers: { "Cache-Control": "private, no-store, max-age=0" },
        },
      );
    }

    return NextResponse.json(
      { url: data.signedUrl },
      { headers: { "Cache-Control": "private, no-store, max-age=0" } },
    );
  } catch (error) {
    console.error("Customer preview URL generation failed:", error);
    return NextResponse.json(
      { error: "Preview is temporarily unavailable." },
      {
        status: 503,
        headers: { "Cache-Control": "private, no-store, max-age=0" },
      },
    );
  }
}
