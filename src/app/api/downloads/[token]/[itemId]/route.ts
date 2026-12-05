import { NextResponse } from "next/server";

import { createSignedDownloadUrl } from "@/features/downloads/services/download-access";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const securityHeaders = {
  "Cache-Control": "no-store, max-age=0",
  Pragma: "no-cache",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
};

function unavailableResponse() {
  return new NextResponse("Download unavailable.", {
    status: 404,
    headers: securityHeaders,
  });
}

function temporaryFailureResponse() {
  return new NextResponse("Download is temporarily unavailable.", {
    status: 503,
    headers: securityHeaders,
  });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string; itemId: string }> },
) {
  const { token, itemId } = await params;
  const result = await createSignedDownloadUrl(token, itemId);

  if (result.status === "temporary") {
    return temporaryFailureResponse();
  }

  if (result.status !== "ok") {
    return unavailableResponse();
  }

  const response = NextResponse.redirect(result.url, 302);
  for (const [name, value] of Object.entries(securityHeaders)) {
    response.headers.set(name, value);
  }

  return response;
}
