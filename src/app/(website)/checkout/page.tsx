import { notFound } from "next/navigation";
import { CheckoutForm, CheckoutProductSummary } from "@/features/checkout/components/CheckoutForm";
import { getCheckoutProduct } from "@/features/checkout/services/get-checkout-product";

type CheckoutPageProps = {
  searchParams: Promise<{ productId?: string | string[] }>;
};

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { productId } = await searchParams;
  if (typeof productId !== "string" || !productId.trim() || productId.length > 64) notFound();

  const product = await getCheckoutProduct(productId.trim());
  if (!product) notFound();

  return (
    <main className="checkout-page">
      <div className="site-container">
        <p className="eyebrow">Guest checkout</p>
        <h1 className="text-page-heading">Your order details</h1>
        <p className="text-body mt-4 max-w-2xl text-muted-foreground">
          Enter your contact details to create a pending order. You will not be charged in this step.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] lg:gap-12">
          <section className="rounded-panel border border-border bg-surface p-5 sm:p-8" aria-labelledby="customer-details-heading">
            <h2 id="customer-details-heading" className="text-subheading mb-6">Contact details</h2>
            <CheckoutForm product={product} />
          </section>
          <CheckoutProductSummary product={product} />
        </div>
      </div>
    </main>
  );
}
