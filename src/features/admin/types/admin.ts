import type {
  DeliveryStatus,
  EnquiryStatus,
  OrderStatus,
  PaymentStatus,
  ProductStatus,
  ProductType,
} from "../../../../generated/prisma/enums";

export type AdminNavItem = { label: string; href: string; icon: string };

export type AdminOverviewData = {
  sales: {
    paidOrderCount: number;
    byCurrency: { currency: string; amount: string }[];
  };
  orders: {
    total: number;
    byStatus: Record<OrderStatus, number>;
  };
  customers: {
    total: number;
    newLast30Days: number;
  };
  products: {
    total: number;
    byType: Record<ProductType, number>;
    byStatus: Record<ProductStatus, number>;
  };
  enquiries: {
    total: number;
    open: number;
    byStatus: Record<EnquiryStatus, number>;
  };
  deliveries: {
    byStatus: Record<DeliveryStatus, number>;
    attention: {
      orderId: string;
      orderReference: string;
      customerName: string;
      customerEmail: string;
      status: DeliveryStatus;
      attempts: number;
      timestamp: Date;
    }[];
  };
  recentOrders: {
    id: string;
    reference: string;
    status: OrderStatus;
    totalAmount: string;
    currency: string;
    createdAt: Date;
    latestPaymentStatus: PaymentStatus | null;
  }[];
  recentEnquiries: {
    id: string;
    name: string;
    engagementType: string | null;
    status: EnquiryStatus;
    createdAt: Date;
  }[];
};




