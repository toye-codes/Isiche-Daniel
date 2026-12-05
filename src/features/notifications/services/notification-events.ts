import type { NewAdminNotification } from "./notification-service";

export type CreateNotification = (
  notification: NewAdminNotification,
) => Promise<boolean>;

export async function persistThenNotifyBestEffort<T>(
  persist: () => Promise<T>,
  notify: (saved: T) => Promise<unknown>,
  onNotificationError: (error: unknown, saved: T) => void,
): Promise<T> {
  const saved = await persist();

  try {
    await notify(saved);
  } catch (error) {
    try {
      onNotificationError(error, saved);
    } catch (loggingError) {
      console.error(
        "[Admin Notifications] Failed to report a notification error.",
        loggingError,
      );
    }
  }

  return saved;
}

function messagePreview(message: string): string {
  const normalized = message.replace(/\s+/g, " ").trim();
  if (!normalized) return "A new project enquiry was received.";
  return normalized.length > 160
    ? `${normalized.slice(0, 157)}...`
    : normalized;
}

export function notifyNewEnquiry(
  enquiry: { id: string; name: string; message: string },
  create: CreateNotification,
): Promise<boolean> {
  return create({
    type: "NEW_ENQUIRY",
    title: `New enquiry from ${enquiry.name}`,
    message: messagePreview(enquiry.message),
    href: `/admin/enquiries/${encodeURIComponent(enquiry.id)}`,
    eventKey: `new-enquiry:${enquiry.id}`,
  });
}

export function notifyOrderPaid(
  order: {
    id: string;
    reference: string;
    customerName: string;
    totalAmount: string;
    currency: string;
  },
  transitionedToPaid: boolean,
  create: CreateNotification,
): Promise<boolean> {
  if (!transitionedToPaid) return Promise.resolve(false);

  return create({
    type: "ORDER_PAID",
    title: `Payment confirmed for ${order.reference}`,
    message: `${order.customerName} paid ${order.currency} ${order.totalAmount}.`,
    href: `/admin/orders/${encodeURIComponent(order.id)}`,
    eventKey: `order-paid:${order.id}`,
  });
}

export function notifyDeliveryFailed(
  delivery: {
    orderId: string;
    orderReference: string;
    attempt: number;
  },
  transitionedToFailed: boolean,
  create: CreateNotification,
): Promise<boolean> {
  if (!transitionedToFailed) return Promise.resolve(false);
  if (!Number.isInteger(delivery.attempt) || delivery.attempt < 1) {
    throw new Error("A valid delivery attempt number is required.");
  }

  return create({
    type: "DELIVERY_FAILED",
    title: `Purchase delivery failed for ${delivery.orderReference}`,
    message: `Purchase email delivery failed on attempt ${delivery.attempt}.`,
    href: `/admin/orders/${encodeURIComponent(delivery.orderId)}`,
    eventKey: `delivery-failed:${delivery.orderId}:attempt:${delivery.attempt}`,
  });
}
