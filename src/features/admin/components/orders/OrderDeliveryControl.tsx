"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { DeliveryStatus } from "../../../../../generated/prisma/enums";
import { retryOrderDelivery } from "../../actions/retry-order-delivery";

type Feedback = {
  tone: "success" | "info" | "error";
  message: string;
};

function actionLabel(
  status: DeliveryStatus | null,
  isStale: boolean,
  isSubmitting: boolean,
): string {
  if (isSubmitting) return "Working…";

  switch (status) {
    case "SENT":
      return "Resend delivery email";
    case "FAILED":
      return "Retry delivery";
    case "PENDING":
      return "Process delivery";
    case "SENDING":
      return isStale ? "Recover stuck delivery" : "Delivery in progress";
    default:
      return "Send delivery email";
  }
}

export function OrderDeliveryControl({
  orderId,
  status,
  isStale,
}: {
  orderId: string;
  status: DeliveryStatus | null;
  isStale: boolean;
}) {
  const router = useRouter();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isActiveSending = status === "SENDING" && !isStale;

  async function runDeliveryAction() {
    if (isSubmitting || isActiveSending) return;

    if (status === "SENT") {
      const confirmed = window.confirm(
        "Resend the purchase email for this order? A new download link will be created. The previous link stays valid until the replacement email is accepted.",
      );
      if (!confirmed) return;
    }

    setFeedback(null);
    setIsSubmitting(true);

    try {
      const result = await retryOrderDelivery(orderId, status === "SENT");
      setFeedback({ tone: result.tone, message: result.message });
      router.refresh();
    } catch {
      setFeedback({
        tone: "error",
        message: "The delivery action could not be completed. Try again.",
      });
      router.refresh();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      {status === "SENDING" && !isStale && (
        <p className="admin-commerce-note">
          Another delivery worker is processing this order. This action unlocks
          once the attempt is stale.
        </p>
      )}
      {status === "SENDING" && isStale && (
        <p className="admin-commerce-note">
          The last attempt appears stuck and can be recovered.
        </p>
      )}
      {status === "SENT" && (
        <p className="admin-commerce-note">
          Resending creates a replacement link. The current link remains valid
          until the replacement email is accepted.
        </p>
      )}
      {status === "FAILED" && (
        <p className="admin-commerce-note">
          Retrying follows the replacement policy: active links stay valid until
          a replacement email is accepted.
        </p>
      )}

      <div className="admin-delivery-actions">
        <button
          className="admin-button"
          type="button"
          disabled={isSubmitting || isActiveSending}
          aria-busy={isSubmitting}
          onClick={() => void runDeliveryAction()}
        >
          {actionLabel(status, isStale, isSubmitting)}
        </button>
      </div>

      {feedback && (
        <p
          className={
            feedback.tone === "success"
              ? "admin-form-success admin-delivery-feedback"
              : feedback.tone === "error"
                ? "admin-form-error admin-delivery-feedback"
                : "admin-delivery-info"
          }
          role={feedback.tone === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}
