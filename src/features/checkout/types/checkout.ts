import type { CheckoutFieldErrors } from "../schemas/checkoutSchema";

export type CheckoutActionState =
  | { status: "idle" }
  | { status: "invalid"; fieldErrors: CheckoutFieldErrors; message: string }
  | { status: "error"; message: string }
  | {
      status: "success";
      orderReference: string;
      orderAmount: string;
      currency: string;
    };

export type CheckoutProductSummary = {
  id: string;
  slug: string;
  title: string;
  productType: "LOOP";
  artwork: import("next/image").ImageProps["src"];
  currency: "NGN";
  unitPrice: string;
};
