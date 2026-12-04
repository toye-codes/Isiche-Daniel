import { Paystack } from "@paystack/paystack-sdk";

const secretKey = process.env.PAYSTACK_SECRET_KEY?.trim();

console.log("[Paystack Key Check]", {
  exists: Boolean(secretKey),
  prefix: secretKey?.slice(0, 8),
  length: secretKey?.length,
});

if (!secretKey) {
  throw new Error("PAYSTACK_SECRET_KEY is not configured");
}

export const paystack = new Paystack(secretKey);
