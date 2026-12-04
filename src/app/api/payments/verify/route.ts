import { NextResponse } from "next/server";

import { verifyPayment } from "@/features/payment/services/verify-payment";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (typeof body.reference !== "string" || !body.reference.trim()) {
      return NextResponse.json(
        { error: "A valid payment reference is required" },
        { status: 400 },
      );
    }

    const result = await verifyPayment(body.reference.trim());

    return NextResponse.json(result);
  } catch (error) {
    console.error("[Payment Verification API Error]:", error);

    if (error instanceof Error) {
      if (error.message === "Payment not found") {
        return NextResponse.json({ error: error.message }, { status: 404 });
      }

      if (
        error.message === "Transaction reference mismatch" ||
        error.message === "Transaction amount mismatch" ||
        error.message === "Transaction currency mismatch"
      ) {
        return NextResponse.json(
          { error: "Payment verification failed" },
          { status: 400 },
        );
      }
    }

    return NextResponse.json(
      { error: "Unable to verify payment. Please try again." },
      { status: 500 },
    );
  }
}
