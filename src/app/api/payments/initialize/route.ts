import { NextResponse } from "next/server";

import { initializePayment } from "@/features/payment/services/initialize-payment";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      typeof body.orderReference !== "string" ||
      !body.orderReference.trim()
    ) {
      return NextResponse.json(
        { error: "A valid order reference is required" },
        { status: 400 },
      );
    }

    const result = await initializePayment(body.orderReference.trim());

    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Order not found") {
        return NextResponse.json({ error: error.message }, { status: 404 });
      }

      if (error.message === "This order is not available for payment") {
        return NextResponse.json({ error: error.message }, { status: 409 });
      }
    }

    console.error("[Payment API Error]:", error);
    return NextResponse.json(
      { error: "Unable to start payment. Please try again." },
      { status: 500 },
    );
  }
}
