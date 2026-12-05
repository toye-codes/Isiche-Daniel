import type {
  DeliveryStatus,
  OrderStatus,
  PaymentStatus,
} from "../../../../generated/prisma/enums";

export const orderStatusLabels: Record<OrderStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

export const deliveryStatusLabels: Record<DeliveryStatus, string> = {
  PENDING: "Pending",
  SENDING: "Sending",
  SENT: "Sent",
  FAILED: "Failed",
};

export function formatAdminTimestamp(value: Date): string {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(value);
}

export function formatMoney(amount: string | number, currency: string): string {
  const value = typeof amount === "number" ? amount : Number(amount);
  if (!Number.isFinite(value)) {
    return `${currency} ${amount}`;
  }

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

export type PaymentSummary = {
  label: string;
  modifier: "paid" | "pending" | "failed" | "refunded" | "none";
  attempts: number;
};

type PaymentForSummary = { status: PaymentStatus };

export function summarizePayments(
  payments: readonly PaymentForSummary[],
): PaymentSummary {
  const attempts = payments.length;

  if (attempts === 0) {
    return { label: "No attempts", modifier: "none", attempts };
  }

  if (payments.some((payment) => payment.status === "REFUNDED")) {
    return { label: "Refunded", modifier: "refunded", attempts };
  }

  if (payments.some((payment) => payment.status === "PAID")) {
    return { label: "Paid", modifier: "paid", attempts };
  }

  if (payments.some((payment) => payment.status === "PENDING")) {
    return { label: "Pending", modifier: "pending", attempts };
  }

  if (payments.some((payment) => payment.status === "FAILED")) {
    return { label: "Failed", modifier: "failed", attempts };
  }

  return { label: "Unknown", modifier: "none", attempts };
}

type OrderItemForPreview = { productName: string; quantity: number };

export function formatOrderItemsPreview(
  items: readonly OrderItemForPreview[],
): string {
  if (items.length === 0) return "No items";

  const shown = items.slice(0, 2).map((item) =>
    item.quantity > 1 ? `${item.productName} ×${item.quantity}` : item.productName,
  );
  const remaining = items.length - shown.length;

  return remaining > 0 ? `${shown.join(", ")} +${remaining} more` : shown.join(", ");
}

export function totalItemQuantity(items: readonly { quantity: number }[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}
