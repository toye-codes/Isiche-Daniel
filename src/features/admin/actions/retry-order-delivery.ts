"use server";

import { revalidatePath } from "next/cache";

import {
  DELIVERY_STALE_TIMEOUT_MS,
  deliverOrder,
  type DeliveryOutcome,
} from "@/features/downloads/services/deliver-order";
import { requireAdmin } from "@/lib/auth/admin";
import { prisma } from "@/lib/prisma";

type DeliveryActionResult = {
  success: boolean;
  message: string;
  tone: "success" | "info" | "error";
};

function resultFromOutcome(
  outcome: DeliveryOutcome,
  resent: boolean,
): DeliveryActionResult {
  switch (outcome.status) {
    case "sent":
      return {
        success: true,
        tone: "success",
        message: resent
          ? "Replacement purchase email sent."
          : "Purchase email sent.",
      };
    case "pending":
      return {
        success: false,
        tone: "info",
        message:
          "A delivery attempt is already in progress. Check the saved status again shortly.",
      };
    case "failed":
      return {
        success: false,
        tone: "error",
        message:
          "Delivery could not be completed. The latest saved status is shown below.",
      };
    case "not_configured":
      return {
        success: false,
        tone: "error",
        message:
          "Email delivery is not configured on the server. Check the deployment environment before retrying.",
      };
    case "skipped":
      switch (outcome.reason) {
        case "order_not_paid":
          return {
            success: false,
            tone: "error",
            message: "Only paid orders can receive delivery emails.",
          };
        case "order_not_found":
          return {
            success: false,
            tone: "error",
            message: "This order could not be found.",
          };
        case "resend_not_claimed":
          return {
            success: false,
            tone: "info",
            message:
              "Another delivery action already handled this order. The latest saved status is shown below.",
          };
        default:
          return {
            success: false,
            tone: "info",
            message:
              "Delivery was not started. The latest saved status is shown below.",
          };
      }
  }
}

export async function retryOrderDelivery(
  orderId: string,
  confirmResend = false,
): Promise<DeliveryActionResult> {
  await requireAdmin();

  const id = typeof orderId === "string" ? orderId.trim() : "";
  if (!id || id.length > 64) {
    return {
      success: false,
      tone: "error",
      message: "Choose a valid order.",
    };
  }

  const order = await prisma.order.findUnique({
    where: { id },
    select: {
      status: true,
      delivery: {
        select: {
          status: true,
          attempts: true,
          lastAttemptAt: true,
        },
      },
    },
  });

  if (!order) {
    return {
      success: false,
      tone: "error",
      message: "This order could not be found.",
    };
  }

  if (order.status !== "PAID") {
    return {
      success: false,
      tone: "error",
      message: "Only paid orders can receive delivery emails.",
    };
  }

  const delivery = order.delivery;
  const isActiveSending =
    delivery?.status === "SENDING" &&
    delivery.lastAttemptAt !== null &&
    Date.now() - delivery.lastAttemptAt.getTime() <
      DELIVERY_STALE_TIMEOUT_MS;

  if (isActiveSending) {
    return {
      success: false,
      tone: "info",
      message:
        "A delivery attempt is already in progress. Wait for it to finish before retrying.",
    };
  }

  const resent = delivery?.status === "SENT";
  if (resent && confirmResend !== true) {
    return {
      success: false,
      tone: "error",
      message: "Confirm that you want to resend the purchase email.",
    };
  }

  let outcome: DeliveryOutcome;
  try {
    outcome = await deliverOrder(id, {
      allowResend: resent,
      expectedAttempts: delivery?.attempts ?? 0,
    });
  } catch {
    console.error("[Admin Order Delivery] Delivery action failed.");
    return {
      success: false,
      tone: "error",
      message: "The delivery action could not be completed. Try again.",
    };
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin");

  return resultFromOutcome(outcome, resent);
}
