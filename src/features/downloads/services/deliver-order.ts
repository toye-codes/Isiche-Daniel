import "server-only";

import type { DeliveryStatus } from "../../../../generated/prisma/enums";
import { createAdminNotificationSafely } from "@/features/notifications/services/prisma-notification-service";
import { notifyDeliveryFailed } from "@/features/notifications/services/notification-events";
import { prisma } from "@/lib/prisma";

import {
  createReplacementDownloadToken,
  isDownloadableOrderItem,
  revokeReplacedDownloadTokens,
} from "./download-access";
import { buildPurchaseDeliveryEmail } from "./purchase-delivery-email";
import { withSerializationRetry } from "./serialization-retry";

// A SENDING record older than this may be reclaimed by another delivery worker.
export const DELIVERY_STALE_TIMEOUT_MS = 10 * 60 * 1000;

// Delivery is at-least-once, not exactly-once. The provider can accept a
// message and the process can fail before the delivery record is finalized.
// A later stale retry may then send a replacement link and revoke the prior
// one. Previous tokens stay valid until a replacement email is accepted.


export type EmailDeliveryStatus =
  | "sent"
  | "pending"
  | "failed"
  | "not_configured";

export type DeliveryOutcome =
  | { status: EmailDeliveryStatus }
  | { status: "skipped"; reason: string };

export type DeliverOrderOptions = {
  allowResend?: boolean;
  expectedAttempts?: number;
};

function resolveApplicationOrigin(): string | null {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const isProduction = process.env.NODE_ENV === "production";

  if (!configured) {
    return isProduction ? null : "http://localhost:3000";
  }

  try {
    const url = new URL(configured);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    if (isProduction && url.protocol !== "https:") {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

function hasSendByteConfiguration(): boolean {
  return Boolean(
    process.env.SENDBYTE_API_KEY?.trim() &&
      process.env.SENDBYTE_FROM_EMAIL?.trim(),
  );
}

function toEmailDeliveryStatus(
  status: DeliveryStatus | null,
): EmailDeliveryStatus {
  switch (status) {
    case "SENT":
      return "sent";
    case "FAILED":
      return "failed";
    case "PENDING":
    case "SENDING":
      return "pending";
    default:
      return "pending";
  }
}

async function readDeliveryStatus(
  orderId: string,
): Promise<DeliveryStatus | null> {
  const delivery = await prisma.orderDelivery.findUnique({
    where: { orderId },
    select: { status: true },
  });

  return delivery?.status ?? null;
}

async function finalizeFailure(
  orderId: string,
  attempt: number,
  safeError: string,
): Promise<boolean> {
  let result: { count: number };
  try {
    result = await prisma.orderDelivery.updateMany({
      where: {
        orderId,
        status: "SENDING",
        attempts: attempt,
      },
      data: {
        status: "FAILED",
        error: safeError,
      },
    });
  } catch (error) {
    console.error("[Order Delivery] Failed to save delivery failure state.", {
      orderId,
      attempt,
      error,
    });
    return false;
  }

  if (result.count !== 1) return false;

  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      select: { reference: true },
    });

    if (!order) {
      console.error(
        "[Order Delivery] Failed delivery has no corresponding order.",
        { orderId, attempt },
      );
      return true;
    }

    await notifyDeliveryFailed(
      { orderId, orderReference: order.reference, attempt },
      true,
      createAdminNotificationSafely,
    );
  } catch (error) {
    console.error(
      "[Order Delivery] Failed to create the admin delivery notification.",
      { orderId, attempt, error },
    );
  }

  return true;
}

async function finalizeSuccess(input: {
  orderId: string;
  attempt: number;
  tokenId: string;
  providerMessageId?: string;
}): Promise<boolean> {
  const now = new Date();

  return prisma.$transaction(async (tx) => {
    const updated = await tx.orderDelivery.updateMany({
      where: {
        orderId: input.orderId,
        status: "SENDING",
        attempts: input.attempt,
      },
      data: {
        status: "SENT",
        sentAt: now,
        providerMessageId: input.providerMessageId ?? null,
        error: null,
      },
    });

    if (updated.count !== 1) {
      return false;
    }

    await revokeReplacedDownloadTokens(
      tx,
      input.orderId,
      input.tokenId,
      now,
    );

    return true;
  });
}

async function runDelivery(
  orderId: string,
  options: DeliverOrderOptions,
): Promise<DeliveryOutcome> {
  const initialOrder = await prisma.order.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      status: true,
      delivery: { select: { status: true } },
    },
  });

  if (!initialOrder) {
    return { status: "skipped", reason: "order_not_found" };
  }

  if (initialOrder.status !== "PAID") {
    return { status: "skipped", reason: "order_not_paid" };
  }

  if (initialOrder.delivery?.status === "SENT" && !options.allowResend) {
    return { status: "sent" };
  }

  await prisma.orderDelivery.createMany({
    data: [{ orderId }],
    skipDuplicates: true,
  });

  const claimNow = new Date();
  const staleBefore = new Date(
    claimNow.getTime() - DELIVERY_STALE_TIMEOUT_MS,
  );
  const expectedAttempts =
    typeof options.expectedAttempts === "number" &&
    Number.isInteger(options.expectedAttempts) &&
    options.expectedAttempts >= 0
      ? options.expectedAttempts
      : undefined;

  const claim = await prisma.orderDelivery.updateMany({
    where: {
      orderId,
      ...(expectedAttempts !== undefined ? { attempts: expectedAttempts } : {}),
      OR: [
        { status: "PENDING" },
        { status: "FAILED" },
        { status: "SENDING", lastAttemptAt: null },
        { status: "SENDING", lastAttemptAt: { lt: staleBefore } },
        ...(options.allowResend ? [{ status: "SENT" as const }] : []),
      ],
    },
    data: {
      status: "SENDING",
      attempts: { increment: 1 },
      lastAttemptAt: claimNow,
    },
  });

  if (claim.count !== 1) {
    const status = await readDeliveryStatus(orderId);

    if (options.allowResend && status === "SENT") {
      return { status: "skipped", reason: "resend_not_claimed" };
    }

    return { status: toEmailDeliveryStatus(status) };
  }

  const delivery = await prisma.orderDelivery.findUnique({
    where: { orderId },
    select: { id: true, attempts: true },
  });

  if (!delivery) {
    return { status: "failed" };
  }

  const attempt = delivery.attempts;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      reference: true,
      status: true,
      customer: { select: { fullName: true, email: true } },
      items: {
        orderBy: { createdAt: "asc" },
        select: {
          productName: true,
          productType: true,
          productId: true,
          downloadPathSnapshot: true,
          fileName: true,
          quantity: true,
          product: { select: { id: true, type: true } },
        },
      },
    },
  });

  if (!order) {
    await finalizeFailure(orderId, attempt, "The order could not be loaded.");
    return { status: "failed" };
  }

  if (order.status !== "PAID") {
    await finalizeFailure(
      orderId,
      attempt,
      "The order is not available for delivery.",
    );
    return { status: "skipped", reason: "order_not_paid" };
  }

  const downloadableItems = order.items.filter(isDownloadableOrderItem);

  if (downloadableItems.length === 0) {
    await finalizeFailure(
      orderId,
      attempt,
      "No downloadable items are available for this order.",
    );
    return { status: "failed" };
  }

  const applicationOrigin = resolveApplicationOrigin();

  if (!hasSendByteConfiguration() || !applicationOrigin) {
    await finalizeFailure(
      orderId,
      attempt,
      "Email delivery is not configured.",
    );
    return { status: "not_configured" };
  }

  let token: Awaited<ReturnType<typeof createReplacementDownloadToken>>;

  try {
    token = await withSerializationRetry(() =>
      createReplacementDownloadToken(order.id),
    );
  } catch {
    await finalizeFailure(
      orderId,
      attempt,
      "The download link could not be prepared.",
    );
    return { status: "failed" };
  }

  const downloadUrl = `${applicationOrigin}/downloads/${encodeURIComponent(
    token.rawToken,
  )}`;

  const email = buildPurchaseDeliveryEmail({
    customerName: order.customer.fullName,
    orderReference: order.reference,
    items: downloadableItems.map((item) => ({
      productName: item.productName,
      quantity: item.quantity,
    })),
    downloadUrl,
    expiresAt: token.expiresAt,
  });

  let sendResult: { success: boolean; messageId?: string };

  try {
    const { sendEmail } = await import("@/lib/sendbyte/email");
    sendResult = await sendEmail({
      to: order.customer.email,
      subject: email.subject,
      html: email.html,
      text: email.text,
      idempotencyKey: `order-delivery:${delivery.id}:attempt:${attempt}`,
    });
  } catch {
    sendResult = { success: false };
  }

  if (!sendResult.success) {
    await finalizeFailure(
      orderId,
      attempt,
      "The email provider did not accept the message.",
    );
    return { status: "failed" };
  }

  try {
    const finalized = await finalizeSuccess({
      orderId,
      attempt,
      tokenId: token.tokenId,
      providerMessageId: sendResult.messageId,
    });

    if (!finalized) {
      console.warn(
        "[Order Delivery] Delivery state changed before finalization.",
        { orderId },
      );
      return {
        status: toEmailDeliveryStatus(await readDeliveryStatus(orderId)),
      };
    }

    return { status: "sent" };
  } catch {
    console.error(
      "[Order Delivery] Email accepted but delivery state could not be finalized.",
      { orderId },
    );
    return { status: "pending" };
  }
}

export function isDeliveryAttemptStale(
  lastAttemptAt: Date | null,
  now = Date.now(),
): boolean {
  return (
    lastAttemptAt === null ||
    now - lastAttemptAt.getTime() >= DELIVERY_STALE_TIMEOUT_MS
  );
}

export async function deliverOrder(
  orderId: string,
  options: DeliverOrderOptions = {},
): Promise<DeliveryOutcome> {
  if (typeof orderId !== "string" || !orderId.trim()) {
    return { status: "skipped", reason: "invalid_order_id" };
  }

  try {
    return await runDelivery(orderId.trim(), options);
  } catch {
    console.error("[Order Delivery] Delivery attempt failed.");
    return { status: "failed" };
  }
}
