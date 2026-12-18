"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeft, CheckCircle2, LockKeyhole } from "lucide-react";
import fallbackArtwork from "@/images/hero_image_1.png";
import { createGuestOrder } from "../actions/create-guest-order";
import { checkoutFieldLimits } from "../schemas/checkoutSchema";
import type {
  CheckoutActionState,
  CheckoutProductSummary,
} from "../types/checkout";

const initialState: CheckoutActionState = { status: "idle" };

function formatMoney(amount: string, currency: string): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount));
}

export function CheckoutForm({ product }: { product: CheckoutProductSummary }) {
  const [state, formAction, pending] = useActionState(
    createGuestOrder,
    initialState,
  );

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

      if (
        authorizationUrl.protocol !== "https:" ||
        authorizationUrl.hostname !== "checkout.paystack.com"
      ) {
        throw new Error("Payment initialization failed");
      }

      window.location.assign(authorizationUrl.toString());
    } catch {
      initializedOrder.current = null;
      setPaymentError(
        "We could not start your payment just now. Your order is still pending; please try again.",
      );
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
      <section aria-live="polite">

        <div className="border border-[#E5E2DD] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <CheckCircle2
              size={22}
              className="text-[#111111]"
              aria-hidden="true"
            />
            <h2 className="text-xl font-semibold text-[#111111]">
              Order created
            </h2>
          </div>

          <p className="mt-4 text-sm leading-6 text-[#77736F]">
            {paymentPending
              ? "Your order is ready. Connecting you to Paystack…"
              : paymentError
                ? "Your order is ready, but payment could not be started."
                : "Your order is ready. Redirecting you to Paystack…"}
          </p>

          <div className="mt-6 border-y border-[#E5E2DD] py-5">
            <div>
              <p className="text-sm text-[#77736F]">Order reference</p>
              <p className="mt-1 break-all text-sm font-medium text-[#111111]">
                {state.orderReference}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-sm text-[#77736F]">Order amount</p>
              <p className="mt-1 text-xl font-semibold text-[#111111]">
                {formatMoney(state.orderAmount, state.currency)}
              </p>
            </div>
          </div>

          {paymentError && (
            <p className="mt-5 text-sm leading-6 text-[#B42318]" role="alert">
              {paymentError}
            </p>
          )}

          {paymentError && (
            <button
              className="mt-6 w-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
              type="button"
              disabled={paymentPending}
              onClick={() => void initializePayment(state.orderReference)}>
              {paymentPending ? "Connecting to Paystack…" : "Try payment again"}
            </button>
          )}

          <div className="mt-6 flex items-center gap-2 text-xs text-[#77736F]">
            <LockKeyhole size={14} aria-hidden="true" />
            Secure payment powered by Paystack.
          </div>
        </div>
      </section>
    );
  }

  const errors = state.status === "invalid" ? state.fieldErrors : {};

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-3xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
          Checkout
        </h1>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
          Your order details
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#77736F]">
          Enter your contact details to create a pending order. You will not be
          charged in this step.
        </p>
      </div>

      <form
        action={formAction}
        className="border border-[#E5E2DD] bg-white p-5 sm:p-7"
        aria-busy={pending}
        onSubmit={(event) => {
          if (submissionLocked.current) {
            event.preventDefault();
            return;
          }

          submissionLocked.current = true;
        }}>
        <input type="hidden" name="productId" value={product.id} />

        <h2 className="mb-6 text-base font-semibold text-[#111111]">
          Your information
        </h2>

        <div className="grid gap-5">
          <div>
            <label
              className="mb-2 block text-sm font-medium text-[#111111]"
              htmlFor="checkout-full-name">
              Full name
            </label>
            <input
              className="w-full border border-[#D6D2CC] bg-white px-4 py-3 text-sm text-[#111111] outline-none placeholder:text-[#A09B94] focus:border-[#111111]"
              id="checkout-full-name"
              name="fullName"
              autoComplete="name"
              required
              maxLength={checkoutFieldLimits.fullName}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "checkout-full-name-error" : undefined
              }
            />
            {errors.fullName && (
              <p
                className="mt-2 text-xs text-[#B42318]"
                id="checkout-full-name-error">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-[#111111]"
              htmlFor="checkout-email">
              Email address
            </label>
            <input
              className="w-full border border-[#D6D2CC] bg-white px-4 py-3 text-sm text-[#111111] outline-none placeholder:text-[#A09B94] focus:border-[#111111]"
              id="checkout-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              maxLength={checkoutFieldLimits.email}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "checkout-email-error" : undefined
              }
            />
            {errors.email && (
              <p
                className="mt-2 text-xs text-[#B42318]"
                id="checkout-email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-[#111111]"
              htmlFor="checkout-phone">
              Phone number
            </label>
            <input
              className="w-full border border-[#D6D2CC] bg-white px-4 py-3 text-sm text-[#111111] outline-none placeholder:text-[#A09B94] focus:border-[#111111]"
              id="checkout-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={checkoutFieldLimits.phone}
              placeholder="Include country code if needed"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "checkout-phone-error" : "checkout-phone-help"
              }
            />
            {errors.phone ? (
              <p
                className="mt-2 text-xs text-[#B42318]"
                id="checkout-phone-error">
                {errors.phone}
              </p>
            ) : (
              <p
                className="mt-2 text-xs text-[#77736F]"
                id="checkout-phone-help">
                Use 7 to 15 digits; a country code is recommended.
              </p>
            )}
          </div>
        </div>

        {state.status === "error" && (
          <p className="mt-5 text-sm text-[#B42318]" role="alert">
            {state.message}
          </p>
        )}

        {state.status === "invalid" && (
          <p className="mt-5 text-sm text-[#B42318]" role="alert">
            {state.message}
          </p>
        )}

        <div className="mt-7 border-t border-[#E5E2DD] pt-6">
          <button type="submit" disabled={pending || paymentPending}>
            <span className="w-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white transition-opacity rounded-2xl hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60">
              {pending
                ? "Creating your order…"
                : `Continue · ${formatMoney(product.unitPrice, product.currency)}`}
            </span>
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#77736F]">
            <LockKeyhole size={14} aria-hidden="true" />
            Secure payment powered by Paystack.
          </div>

          <p
            className="mt-3 text-center text-xs text-[#77736F]"
            aria-live="polite">
            {pending
              ? "Please wait while we create your pending order."
              : "click on payment to proceed."}
          </p>
        </div>
      </form>
    </div>
  );
}

export function CheckoutProductSummary({
  product,
}: {
  product: CheckoutProductSummary;
}) {
  const image = product.artwork ?? fallbackArtwork;

  return (
    <aside
      className="h-fit border border-[#E5E2DD] bg-white p-5 sm:p-6"
      aria-label="Order summary">
      <h2 className="text-base font-semibold text-[#111111]">Order summary</h2>

      <div className="mt-5 flex gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#F2F1EE] sm:h-24 sm:w-24">
          <Image
            src={image}
            alt={`${product.title} artwork`}
            fill
            sizes="96px"
            unoptimized={typeof image === "string"}
            className="object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-col justify-center">
          <p className="text-sm font-semibold text-[#111111]">
            {product.title}
          </p>
          <p className="mt-2 text-xs text-[#77736F]">
            Digital product · Quantity 1
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-[#E5E2DD] pt-5">
        <dl className="grid gap-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-[#77736F]">Product price</dt>
            <dd className="font-medium text-[#111111]">
              {formatMoney(product.unitPrice, product.currency)}
            </dd>
          </div>

          <div className="flex justify-between gap-4 border-t border-[#E5E2DD] pt-4">
            <dt className="font-semibold text-[#111111]">Order total</dt>
            <dd className="font-semibold text-[#111111]">
              {formatMoney(product.unitPrice, product.currency)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 border-t border-[#E5E2DD] pt-5">
        <div className="flex items-start gap-2 text-xs text-[#77736F]">
          <LockKeyhole
            size={15}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="leading-5">
            Your payment will be processed securely through Paystack. Your
            digital product will be available after successful payment.
          </p>
        </div>
      </div>
    </aside>
  );
}
