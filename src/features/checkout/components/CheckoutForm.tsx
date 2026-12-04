"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import fallbackArtwork from "@/images/hero_image_1.png";
import { createGuestOrder } from "../actions/create-guest-order";
import { checkoutFieldLimits } from "../schemas/checkoutSchema";
import type { CheckoutActionState, CheckoutProductSummary } from "../types/checkout";

const initialState: CheckoutActionState = { status: "idle" };
function formatMoney(amount: string, currency: string): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 3,
  }).format(Number(amount));
}

export function CheckoutForm({ product }: { product: CheckoutProductSummary }) {
  const [state, formAction, pending] = useActionState(createGuestOrder, initialState);
  const [paymentPending, setPaymentPending] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const initializedOrder = useRef<string | null>(null);
  const submissionLocked = useRef(false);

  const initializePayment = useCallback(async (orderReference: string) => {
    if (initializedOrder.current === orderReference) return;
    initializedOrder.current = orderReference;
    setPaymentPending(true);
    setPaymentError(null);

    try {
      const response = await fetch("/api/payments/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderReference }),
      });
      const result: { authorizationUrl?: unknown } = await response.json();
      if (!response.ok || typeof result.authorizationUrl !== "string") {
        throw new Error("Payment initialization failed");
      }
      const authorizationUrl = new URL(result.authorizationUrl);
      if (authorizationUrl.protocol !== "https:" || authorizationUrl.hostname !== "checkout.paystack.com") {
        throw new Error("Payment initialization failed");
      }
      window.location.assign(authorizationUrl.toString());
    } catch {
      initializedOrder.current = null;
      setPaymentError("We could not start your payment just now. Your order is still pending; please try again.");
    } finally {
      setPaymentPending(false);
    }
  }, []);

  useEffect(() => {
    if (state.status !== "success") return;
    const timeout = window.setTimeout(
      () => void initializePayment(state.orderReference),
      0,
    );
    return () => window.clearTimeout(timeout);
  }, [state, initializePayment]);

  useEffect(() => {
    if (!pending) submissionLocked.current = false;
  }, [pending]);

  if (state.status === "success") {
    return (
      <section className="rounded-panel border border-border bg-surface p-6 sm:p-8" aria-live="polite">
        <p className="eyebrow">Order created</p>
        <h2 className="text-section-heading">You&apos;re ready for the next step.</h2>
        <p className="text-body mt-4 text-muted-foreground">
          {paymentPending
            ? "Your order is ready. Connecting you to Paystack…"
            : paymentError
              ? "Your order is ready, but payment could not be started."
              : "Your order is ready. Redirecting you to Paystack…"}
        </p>
        <p className="mt-6 text-small">Order reference</p>
        <p className="mt-1 break-all font-semibold" aria-label="Order reference">{state.orderReference}</p>
        <p className="mt-4 text-small">Order amount</p>
        <p className="mt-1 font-semibold">{formatMoney(state.orderAmount, state.currency)}</p>
        {paymentError && <p className="form-feedback form-feedback--error mt-4" role="alert">{paymentError}</p>}
        {paymentError && (
          <button className="button button-primary mt-6" type="button" disabled={paymentPending} onClick={() => void initializePayment(state.orderReference)}>
            {paymentPending ? "Connecting to Paystack…" : "Try payment again"}
          </button>
        )}
        <Link className="button button-primary mt-7" href="/loopstore">Return to the loop store</Link>
      </section>
    );
  }

  const errors = state.status === "invalid" ? state.fieldErrors : {};

  return (
    <form
      action={formAction}
      className="grid gap-5"
      aria-busy={pending}
      onSubmit={(event) => {
        if (submissionLocked.current) {
          event.preventDefault();
          return;
        }
        submissionLocked.current = true;
      }}
    >
      <input type="hidden" name="productId" value={product.id} />

      <div>
        <label className="form-label" htmlFor="checkout-full-name">Full name <span className="text-accent">*</span></label>
        <input
          className="form-field"
          id="checkout-full-name"
          name="fullName"
          autoComplete="name"
          required
          maxLength={checkoutFieldLimits.fullName}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "checkout-full-name-error" : undefined}
        />
        {errors.fullName && <p className="form-error" id="checkout-full-name-error">{errors.fullName}</p>}
      </div>

      <div>
        <label className="form-label" htmlFor="checkout-email">Email address <span className="text-accent">*</span></label>
        <input
          className="form-field"
          id="checkout-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={checkoutFieldLimits.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "checkout-email-error" : undefined}
        />
        {errors.email && <p className="form-error" id="checkout-email-error">{errors.email}</p>}
      </div>

      <div>
        <label className="form-label" htmlFor="checkout-phone">Phone number <span className="text-accent">*</span></label>
        <input
          className="form-field"
          id="checkout-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={checkoutFieldLimits.phone}
          placeholder="Include country code if needed"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "checkout-phone-error" : "checkout-phone-help"}
        />
        {errors.phone
          ? <p className="form-error" id="checkout-phone-error">{errors.phone}</p>
          : <p className="form-help" id="checkout-phone-help">Use 7 to 15 digits; a country code is recommended.</p>}
      </div>

      {state.status === "error" && <p className="form-feedback form-feedback--error" role="alert">{state.message}</p>}
      {state.status === "invalid" && <p className="form-feedback form-feedback--error" role="alert">{state.message}</p>}

      <button className="button button-primary w-full" type="submit" disabled={pending || paymentPending}>
        {pending ? "Creating your order…" : `Continue · ${formatMoney(product.unitPrice, product.currency)}`}
      </button>
      <p className="text-small text-muted-foreground" aria-live="polite">
        {pending ? "Please wait while we create your pending order." : "Payment is not collected in this step."}
      </p>
    </form>
  );
}

export function CheckoutProductSummary({ product }: { product: CheckoutProductSummary }) {
  const image = product.artwork ?? fallbackArtwork;

  return (
    <aside className="h-fit rounded-panel border border-border bg-surface p-5 sm:p-6" aria-label="Order summary">
      <h2 className="text-subheading">Order summary</h2>
      <div className="mt-5 flex gap-4">
        <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-card bg-surface-muted">
          <Image src={image} alt={`${product.title} artwork`} fill sizes="112px" unoptimized={typeof image === "string"} className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="text-label text-muted-foreground">Guitar loop</p>
          <p className="mt-1 font-semibold">{product.title}</p>
          <p className="mt-2 text-small text-muted-foreground">Quantity 1</p>
        </div>
      </div>
      <dl className="mt-6 grid gap-3 border-t border-border pt-5 text-small">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Product price</dt>
          <dd>{formatMoney(product.unitPrice, product.currency)}</dd>
        </div>
        <div className="flex justify-between gap-4 font-semibold">
          <dt>Order total</dt>
          <dd>{formatMoney(product.unitPrice, product.currency)}</dd>
        </div>
      </dl>
    </aside>
  );
}
