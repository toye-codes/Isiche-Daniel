"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, Clock3, LoaderCircle } from "lucide-react";

type VerificationResponse = {
  verified?: unknown;
  status?: unknown;
  customerEmail?: unknown;
  emailDeliveryStatus?: unknown;
};

type EmailDeliveryStatus = "sent" | "pending" | "failed" | "not_configured";

type CallbackState =
  | { status: "checking" }
  | {
      status: "success";
      customerEmail: string;
      emailDeliveryStatus: EmailDeliveryStatus;
    }
  | { status: "review_required" }
  | { status: "pending" }
  | { status: "failed" }
  | { status: "unavailable" }
  | { status: "missing" };

export function PaymentCallback({ reference }: { reference: string }) {
  const [state, setState] = useState<CallbackState>(
    reference ? { status: "checking" } : { status: "missing" },
  );
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!reference) return;

    let current = true;

    async function verify() {
      try {
        const response = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reference }),
        });
        const result = (await response.json()) as VerificationResponse;
        if (!response.ok) throw new Error("Verification unavailable");
        if (!current) return;

        if (result.verified === true && result.status === "success") {
          const deliveryStatus = result.emailDeliveryStatus;
          setState({
            status: "success",
            customerEmail:
              typeof result.customerEmail === "string"
                ? result.customerEmail
                : "Email address unavailable",
            emailDeliveryStatus:
              deliveryStatus === "sent" ||
              deliveryStatus === "pending" ||
              deliveryStatus === "failed"
                ? deliveryStatus
                : "not_configured",
          });
        } else if (result.status === "review_required") {
          setState({ status: "review_required" });
        } else if (result.status === "failed" || result.status === "abandoned") {
          setState({ status: "failed" });
        } else {
          setState({ status: "pending" });
        }
      } catch {
        if (current) setState({ status: "unavailable" });
      }
    }

    void verify();
    return () => {
      current = false;
    };
  }, [reference, retryCount]);

  const success = state.status === "success";
  const checking = state.status === "checking";
  const title =
    state.status === "success"
      ? "Purchase successful!"
      : state.status === "checking"
        ? "Checking your payment"
        : state.status === "pending"
          ? "Payment is still processing"
          : state.status === "review_required"
            ? "Payment confirmed; order needs review"
          : state.status === "failed"
            ? "Payment wasn’t completed"
            : state.status === "missing"
              ? "Payment reference missing"
              : "We couldn’t confirm your payment";

  return (
    <main className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-primary/55 p-4 sm:p-8">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-callback-title"
        aria-describedby="payment-callback-description"
        className="w-full max-w-xl rounded-panel border border-border bg-surface p-6 shadow-panel sm:p-10"
      >
        <div
          className={`mb-6 grid size-14 place-items-center rounded-full ${
            success
              ? "bg-success/10 text-success"
              : checking || state.status === "pending" || state.status === "review_required"
                ? "bg-surface-muted text-foreground"
                : "bg-destructive/10 text-destructive"
          }`}
          aria-hidden="true"
        >
          {success ? (
            <CircleCheck size={30} strokeWidth={1.8} />
          ) : checking ? (
            <LoaderCircle className="animate-spin" size={28} strokeWidth={1.8} />
          ) : state.status === "pending" ? (
            <Clock3 size={28} strokeWidth={1.8} />
          ) : state.status === "review_required" ? (
            <CircleAlert size={28} strokeWidth={1.8} />
          ) : (
            <CircleAlert size={28} strokeWidth={1.8} />
          )}
        </div>

        <p className="eyebrow">
          {success
            ? "Payment confirmed"
            : state.status === "review_required"
              ? "Manual order review"
              : "Isiche Store checkout"}
        </p>
        <h1 id="payment-callback-title" className="text-section-heading" aria-live="polite">
          {title}
        </h1>

        {success ? (
          <div className="mt-5 space-y-5 text-body">
            <p id="payment-callback-description">
              {state.emailDeliveryStatus === "sent"
                ? "Your payment is confirmed, and your purchase link has been sent to this email address."
                : state.emailDeliveryStatus === "pending"
                  ? "Your payment is confirmed. Your purchase link is being sent to this email address."
                  : state.emailDeliveryStatus === "failed"
                    ? "Your payment is confirmed, but we could not send the purchase link to this email address."
                    : "Your payment is confirmed. Purchase link delivery by email is not set up yet, so no link has been sent."}
            </p>
            <div className="rounded-card border border-border bg-surface-muted p-4 sm:p-5">
              <p className="text-small text-muted-foreground">
                Checkout email
              </p>
              <p className="mt-1 break-all font-semibold">
                {state.customerEmail}
              </p>
            </div>
            {state.emailDeliveryStatus === "sent" && (
              <p className="text-small text-muted-foreground">
                If the message does not appear in your inbox, check your spam or
                promotions folder.
              </p>
            )}
          </div>
        ) : (
          <p
            id="payment-callback-description"
            className="mt-4 text-body text-muted-foreground"
            aria-live="polite"
          >
            {state.status === "checking"
              ? "We’re checking the transaction with Paystack. This can take a few seconds."
              : state.status === "pending"
                ? "Paystack has not confirmed this payment yet. You can check again in a moment."
                : state.status === "review_required"
                  ? "Paystack confirmed your payment, but this order needs manual review. Your purchase is not yet complete. Please contact the store before trying to pay again."
                : state.status === "failed"
                  ? "No successful payment was confirmed. You can return to the store and try again."
                  : state.status === "missing"
                    ? "This page needs a payment reference to check the transaction. Return to the store to continue."
                    : "The payment service could not confirm the transaction right now. Please try checking again."}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {(state.status === "pending" || state.status === "unavailable") && (
            <button
              className="button button-primary w-full sm:w-auto"
              type="button"
              onClick={() => {
                setState({ status: "checking" });
                setRetryCount((count) => count + 1);
              }}
            >
              Check payment again
            </button>
          )}
          <Link
            className={`button ${success ? "button-primary" : "button-secondary"} w-full sm:w-auto`}
            href="/loopstore"
          >
            Return to the store
          </Link>
        </div>
      </section>
    </main>
  );
}
