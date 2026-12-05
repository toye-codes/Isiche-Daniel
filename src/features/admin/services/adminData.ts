import "server-only";

import type {
  DeliveryStatus,
  EnquiryStatus,
  OrderStatus,
  ProductStatus,
  ProductType,
} from "../../../../generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import type { AdminOverviewData } from "../types/admin";

const RECENT_RECORD_LIMIT = 3;
const THIRTY_DAYS_IN_MILLISECONDS = 30 * 24 * 60 * 60 * 1000;

export type AdminOverviewResult =
  | { success: true; data: AdminOverviewData }
  | { success: false; message: string };

export async function getAdminOverviewData(): Promise<AdminOverviewResult> {
  const thirtyDaysAgo = new Date(Date.now() - THIRTY_DAYS_IN_MILLISECONDS);

  try {
    const [
      orderGroups,
      paidOrderGroups,
      customerCount,
      newCustomerCount,
      productGroups,
      enquiryGroups,
      deliveryGroups,
      recentOrders,
      recentEnquiries,
      attentionDeliveryOrders,
    ] = await Promise.all([
      prisma.order.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      prisma.order.groupBy({
        by: ["currency"],
        where: { status: "PAID" },
        _count: { _all: true },
        _sum: { totalAmount: true },
        orderBy: { currency: "asc" },
      }),
      prisma.customer.count(),
      prisma.customer.count({
        where: { createdAt: { gte: thirtyDaysAgo } },
      }),
      prisma.product.groupBy({
        by: ["type", "status"],
        _count: { _all: true },
      }),
      prisma.enquiry.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      prisma.orderDelivery.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: RECENT_RECORD_LIMIT,
        select: {
          id: true,
          reference: true,
          status: true,
          totalAmount: true,
          currency: true,
          createdAt: true,
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
            select: { status: true },
          },
        },
      }),
      prisma.enquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: RECENT_RECORD_LIMIT,
        select: {
          id: true,
          name: true,
          engagementType: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.order.findMany({
        where: {
          delivery: {
            is: { status: { in: ["PENDING", "SENDING", "FAILED"] } },
          },
        },
        orderBy: { delivery: { updatedAt: "desc" } },
        take: RECENT_RECORD_LIMIT,
        select: {
          id: true,
          reference: true,
          customer: {
            select: {
              fullName: true,
              email: true,
            },
          },
          delivery: {
            select: {
              status: true,
              attempts: true,
              lastAttemptAt: true,
              updatedAt: true,
            },
          },
        },
      }),
    ]);

    const orderCounts: Record<OrderStatus, number> = {
      PENDING: 0,
      PAID: 0,
      CANCELLED: 0,
      REFUNDED: 0,
    };
    for (const group of orderGroups) {
      orderCounts[group.status] = group._count._all;
    }

    const productCountsByType: Record<ProductType, number> = {
      LOOP: 0,
      TUTORIAL: 0,
    };
    const productCountsByStatus: Record<ProductStatus, number> = {
      DRAFT: 0,
      PUBLISHED: 0,
      ARCHIVED: 0,
    };
    for (const group of productGroups) {
      productCountsByType[group.type] += group._count._all;
      productCountsByStatus[group.status] += group._count._all;
    }

    const enquiryCounts: Record<EnquiryStatus, number> = {
      NEW: 0,
      IN_PROGRESS: 0,
      CLOSED: 0,
    };
    for (const group of enquiryGroups) {
      enquiryCounts[group.status] = group._count._all;
    }

    const deliveryCounts: Record<DeliveryStatus, number> = {
      PENDING: 0,
      SENDING: 0,
      SENT: 0,
      FAILED: 0,
    };
    for (const group of deliveryGroups) {
      deliveryCounts[group.status] = group._count._all;
    }

    return {
      success: true,
      data: {
        sales: {
          paidOrderCount: orderCounts.PAID,
          byCurrency: paidOrderGroups.map((group) => ({
            currency: group.currency,
            amount: group._sum.totalAmount?.toString() ?? "0",
          })),
        },
        orders: {
          total: Object.values(orderCounts).reduce(
            (total, count) => total + count,
            0,
          ),
          byStatus: orderCounts,
        },
        customers: {
          total: customerCount,
          newLast30Days: newCustomerCount,
        },
        products: {
          total: Object.values(productCountsByType).reduce(
            (total, count) => total + count,
            0,
          ),
          byType: productCountsByType,
          byStatus: productCountsByStatus,
        },
        enquiries: {
          total: Object.values(enquiryCounts).reduce(
            (total, count) => total + count,
            0,
          ),
          open: enquiryCounts.NEW + enquiryCounts.IN_PROGRESS,
          byStatus: enquiryCounts,
        },
        deliveries: {
          byStatus: deliveryCounts,
          attention: attentionDeliveryOrders.flatMap((order) => {
            const delivery = order.delivery;
            if (!delivery) return [];

            return [{
              orderId: order.id,
              orderReference: order.reference,
              customerName: order.customer.fullName,
              customerEmail: order.customer.email,
              status: delivery.status,
              attempts: delivery.attempts,
              timestamp: delivery.lastAttemptAt ?? delivery.updatedAt,
            }];
          }),
        },
        recentOrders: recentOrders.map((order) => ({
          id: order.id,
          reference: order.reference,
          status: order.status,
          totalAmount: order.totalAmount.toString(),
          currency: order.currency,
          createdAt: order.createdAt,
          latestPaymentStatus: order.payments[0]?.status ?? null,
        })),
        recentEnquiries,
      },
    };
  } catch (error) {
    console.error("Failed to load admin overview data:", error);
    return {
      success: false,
      message: "Overview data could not be loaded. Please refresh and try again.",
    };
  }
}
