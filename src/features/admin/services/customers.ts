import "server-only";

import { Prisma } from "../../../../generated/prisma/client";
import type {
  OrderStatus,
  PaymentStatus,
} from "../../../../generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { summarizePayments, type PaymentSummary } from "../utils/commerce";

type CustomerOrderRow = {
  id: string;
  reference: string;
  status: OrderStatus;
  totalAmount: Prisma.Decimal;
  currency: string;
  createdAt: Date;
  paidAt: Date | null;
  payments: { status: PaymentStatus; paidAt: Date | null }[];
  _count: { items: number };
};

type CustomerRecord = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  createdAt: Date;
  orders: CustomerOrderRow[];
};

export type AdminCustomerSummary = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  createdAt: Date;
  orderCount: number;
  paidOrderCount: number;
  paidTotals: { currency: string; amount: string }[];
  lastPaidAt: Date | null;
};

export type AdminCustomerDetail = AdminCustomerSummary & {
  orders: {
    id: string;
    reference: string;
    status: OrderStatus;
    totalAmount: string;
    currency: string;
    createdAt: Date;
    itemCount: number;
    paymentSummary: PaymentSummary;
  }[];
};

export function buildCustomerSummary(customer: CustomerRecord): AdminCustomerSummary {
  const paidOrders = customer.orders.filter((order) => order.status === "PAID");

  const totalsByCurrency = new Map<string, Prisma.Decimal>();
  for (const order of paidOrders) {
    const current = totalsByCurrency.get(order.currency) ?? new Prisma.Decimal(0);
    totalsByCurrency.set(order.currency, current.plus(order.totalAmount));
  }

  const paidTotals = [...totalsByCurrency.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([currency, amount]) => ({ currency, amount: amount.toString() }));

  let lastPaidAt: Date | null = null;
  for (const order of paidOrders) {
    const timestamps = [
      order.paidAt,
      ...order.payments
        .filter((payment) => payment.status === "PAID")
        .map((payment) => payment.paidAt),
      order.createdAt,
    ];

    for (const timestamp of timestamps) {
      if (timestamp && (!lastPaidAt || timestamp > lastPaidAt)) {
        lastPaidAt = timestamp;
      }
    }
  }

  return {
    id: customer.id,
    fullName: customer.fullName,
    email: customer.email,
    phone: customer.phone,
    createdAt: customer.createdAt,
    orderCount: customer.orders.length,
    paidOrderCount: paidOrders.length,
    paidTotals,
    lastPaidAt,
  };
}

export async function getAdminCustomers(): Promise<AdminCustomerSummary[]> {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      createdAt: true,
      orders: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          reference: true,
          status: true,
          totalAmount: true,
          currency: true,
          createdAt: true,
          paidAt: true,
          payments: { select: { status: true, paidAt: true } },
          _count: { select: { items: true } },
        },
      },
    },
  });

  return customers.map(buildCustomerSummary);
}

export async function getAdminCustomer(
  id: string,
): Promise<AdminCustomerDetail | null> {
  const customer = await prisma.customer.findUnique({
    where: { id },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      createdAt: true,
      orders: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          reference: true,
          status: true,
          totalAmount: true,
          currency: true,
          createdAt: true,
          paidAt: true,
          payments: { select: { status: true, paidAt: true } },
          _count: { select: { items: true } },
        },
      },
    },
  });

  if (!customer) return null;

  return {
    ...buildCustomerSummary(customer),
    orders: customer.orders.map((order) => ({
      id: order.id,
      reference: order.reference,
      status: order.status,
      totalAmount: order.totalAmount.toString(),
      currency: order.currency,
      createdAt: order.createdAt,
      itemCount: order._count.items,
      paymentSummary: summarizePayments(order.payments),
    })),
  };
}
