import "server-only";

import type {
  DeliveryStatus,
  OrderStatus,
  PaymentStatus,
  ProductType,
} from "../../../../generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export type AdminOrderListItem = {
  id: string;
  reference: string;
  status: OrderStatus;
  totalAmount: string;
  currency: string;
  createdAt: Date;
  paidAt: Date | null;
  customer: {
    id: string;
    fullName: string;
    email: string;
  };
  items: {
    id: string;
    productName: string;
    quantity: number;
  }[];
  payments: {
    id: string;
    status: PaymentStatus;
    reference: string;
    amount: string;
    currency: string;
    createdAt: Date;
    paidAt: Date | null;
  }[];
  delivery: {
    status: DeliveryStatus;
    attempts: number;
  } | null;
};

export type AdminOrderDetail = Omit<
  AdminOrderListItem,
  "customer" | "items" | "payments" | "delivery"
> & {
  cancelledAt: Date | null;
  refundedAt: Date | null;
  customer: AdminOrderListItem["customer"] & { phone: string | null };
  items: {
    id: string;
    productId: string | null;
    productName: string;
    productType: ProductType;
    unitPrice: string;
    quantity: number;
    subtotal: string;
  }[];
  payments: {
    id: string;
    status: PaymentStatus;
    provider: "PAYSTACK";
    reference: string;
    providerTransactionId: string | null;
    amount: string;
    currency: string;
    createdAt: Date;
    paidAt: Date | null;
    failedAt: Date | null;
    refundedAt: Date | null;
  }[];
  delivery: {
    status: DeliveryStatus;
    attempts: number;
    lastAttemptAt: Date | null;
    sentAt: Date | null;
    error: string | null;
  } | null;
};

export async function getAdminOrders(): Promise<AdminOrderListItem[]> {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      reference: true,
      status: true,
      totalAmount: true,
      currency: true,
      createdAt: true,
      paidAt: true,
      customer: {
        select: { id: true, fullName: true, email: true },
      },
      items: {
        select: { id: true, productName: true, quantity: true },
      },
      payments: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          status: true,
          reference: true,
          amount: true,
          currency: true,
          createdAt: true,
          paidAt: true,
        },
      },
      delivery: {
        select: { status: true, attempts: true },
      },
    },
  });

  return orders.map((order) => ({
    ...order,
    totalAmount: order.totalAmount.toString(),
    items: order.items,
    payments: order.payments.map((payment) => ({
      ...payment,
      amount: payment.amount.toString(),
    })),
  }));
}

export async function getAdminOrder(id: string): Promise<AdminOrderDetail | null> {
  const order = await prisma.order.findUnique({
    where: { id },
    select: {
      id: true,
      reference: true,
      status: true,
      totalAmount: true,
      currency: true,
      createdAt: true,
      paidAt: true,
      cancelledAt: true,
      refundedAt: true,
      customer: {
        select: { id: true, fullName: true, email: true, phone: true },
      },
      items: {
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          productId: true,
          productName: true,
          productType: true,
          unitPrice: true,
          quantity: true,
          subtotal: true,
        },
      },
      payments: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          status: true,
          provider: true,
          reference: true,
          providerTransactionId: true,
          amount: true,
          currency: true,
          createdAt: true,
          paidAt: true,
          failedAt: true,
          refundedAt: true,
        },
      },
      delivery: {
        select: {
          status: true,
          attempts: true,
          lastAttemptAt: true,
          sentAt: true,
          error: true,
        },
      },
    },
  });

  if (!order) return null;

  return {
    ...order,
    totalAmount: order.totalAmount.toString(),
    items: order.items.map((item) => ({
      ...item,
      unitPrice: item.unitPrice.toString(),
      subtotal: item.subtotal.toString(),
    })),
    payments: order.payments.map((payment) => ({
      ...payment,
      amount: payment.amount.toString(),
    })),
  };
}
