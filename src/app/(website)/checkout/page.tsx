import { notFound } from "next/navigation";
import {
  CheckoutForm,
  CheckoutProductSummary,
} from "@/features/checkout/components/CheckoutForm";
import { getCheckoutProduct } from "@/features/checkout/services/get-checkout-product";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type CheckoutPageProps = {
  searchParams: Promise<{ productId?: string | string[] }>;
};

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const { productId } = await searchParams;

  if (
    typeof productId !== "string" ||
    !productId.trim() ||
    productId.length > 64
  ) {
    notFound();
  }

  const product = await getCheckoutProduct(productId.trim());

  if (!product) notFound();

  return (
    <main className="min-h-screen bg-[#FAFAF8] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="">
            <Link
              href="/loopstore"
              className="mb-8 inline-flex items-center gap-2 text-sm text-[#77736F] hover:text-[#111111]">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Loopstore
            </Link>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <section aria-labelledby="customer-details-heading">
            <CheckoutForm product={product} />
          </section>

          <CheckoutProductSummary product={product} />
        </div>
      </div>
    </main>
  );
}
