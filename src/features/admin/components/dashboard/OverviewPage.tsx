import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { getAdminOverviewData } from "../../services/adminData";
import {
  deliveryStatusLabels,
  formatAdminTimestamp,
  formatMoney,
  orderStatusLabels,
  paymentStatusLabels,
} from "../../utils/commerce";
import { enquiryStatusLabels, formatEnquiryTimestamp } from "../../utils/enquiry";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";
import {
  ArrowRight,
  Boxes,
  ClipboardList,
  DollarSign,
  Mail,
  Users,
} from "lucide-react";

export async function OverviewPage() {
  await requireAdmin();
  const result = await getAdminOverviewData();

  if (!result.success) {
    return (
      <>
        <AdminPageHeader
          title="Overview"
          description="Here's what's happening with your store and business."
        />
        <p className="admin-form-error" role="alert">
          {result.message}
        </p>
      </>
    );
  }

  const { data } = result;
  const orderBreakdown = [
    `Paid ${data.orders.byStatus.PAID}`,
    `Pending ${data.orders.byStatus.PENDING}`,
    `Cancelled ${data.orders.byStatus.CANCELLED}`,
    `Refunded ${data.orders.byStatus.REFUNDED}`,
  ].join(" · ");
  const productBreakdown = [
    `Loops ${data.products.byType.LOOP}`,
    `Tutorials ${data.products.byType.TUTORIAL}`,
    `Draft ${data.products.byStatus.DRAFT}`,
    `Published ${data.products.byStatus.PUBLISHED}`,
    `Archived ${data.products.byStatus.ARCHIVED}`,
  ].join(" · ");
  const enquiryBreakdown = [
    `Open ${data.enquiries.open}`,
    `New ${data.enquiries.byStatus.NEW}`,
    `In progress ${data.enquiries.byStatus.IN_PROGRESS}`,
    `Closed ${data.enquiries.byStatus.CLOSED}`,
  ].join(" · ");
  const metrics = [
    {
      label: "Paid order value",
      value: data.sales.byCurrency.length ? (
        <span className="admin-metric-currency-values">
          {data.sales.byCurrency.map(({ currency, amount }) => (
            <span key={currency}>{formatMoney(amount, currency)}</span>
          ))}
        </span>
      ) : (
        "—"
      ),
      detail: `${data.sales.paidOrderCount} paid orders`,
      icon: DollarSign,
    },
    {
      label: "Total orders",
      value: String(data.orders.total),
      detail: orderBreakdown,
      icon: ClipboardList,
    },
    {
      label: "Customers",
      value: String(data.customers.total),
      detail: `New in the last 30 days: ${data.customers.newLast30Days}`,
      icon: Users,
    },
    {
      label: "Products",
      value: String(data.products.total),
      detail: productBreakdown,
      icon: Boxes,
    },
    {
      label: "Enquiries",
      value: String(data.enquiries.total),
      detail: enquiryBreakdown,
      icon: Mail,
    },
  ];

  return <>
    <AdminPageHeader
      title="Overview"
      description="Here's what's happening with your store and business."
    />

    <section className="admin-metric-grid" aria-label="Business metrics">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <article className="admin-metric-card" key={metric.label}>
            <span className="admin-metric-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.8} />
            </span>
            <span className="admin-metric-label">{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.detail}</small>
          </article>
        );
      })}
    </section>

    <section className="admin-panel admin-recent-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Recent orders</h2>
          <p>Latest orders with their current order and payment statuses</p>
        </div>
        <Link href="/admin/orders" className="admin-text-link">
          View orders <ArrowRight aria-hidden="true" size={14} />
        </Link>
      </div>
      {data.recentOrders.length ? (
        <ul className="admin-commerce-ordered">
          {data.recentOrders.map((order) => (
            <li key={order.id}>
              <Link href={`/admin/orders/${order.id}`}>
                <span>
                  <strong>{order.reference}</strong>
                  <small>
                    {formatAdminTimestamp(order.createdAt)} · Latest payment:{" "}
                    {order.latestPaymentStatus
                      ? paymentStatusLabels[order.latestPaymentStatus]
                      : "No attempt"}
                  </small>
                </span>
                <span>{formatMoney(order.totalAmount, order.currency)}</span>
                <span
                  className={`admin-commerce-status admin-commerce-status--${order.status.toLowerCase()}`}
                >
                  {orderStatusLabels[order.status]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No orders yet"
          detail="Orders will appear here after a customer starts checkout."
        />
      )}
    </section>

    <section className="admin-panel admin-recent-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Recent enquiries</h2>
          <p>Latest project requests</p>
        </div>
        <Link href="/admin/enquiries" className="admin-text-link">
          View enquiries <ArrowRight aria-hidden="true" size={14} />
        </Link>
      </div>
      {data.recentEnquiries.length ? (
        <ul className="admin-enquiry-recent-list">
          {data.recentEnquiries.map((enquiry) => (
            <li key={enquiry.id}>
              <Link href={`/admin/enquiries/${enquiry.id}`}>
                <span>
                  <strong>{enquiry.name}</strong>
                  <small>{enquiry.engagementType ?? "Project enquiry"}</small>
                </span>
                <span
                  className={`admin-enquiry-status admin-enquiry-status--${enquiry.status.toLowerCase()}`}
                >
                  {enquiryStatusLabels[enquiry.status]}
                </span>
                <time dateTime={enquiry.createdAt.toISOString()}>
                  {formatEnquiryTimestamp(enquiry.createdAt)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No enquiries yet"
          detail="New project enquiries will appear here when submitted."
        />
      )}
    </section>

    <section className="admin-panel admin-recent-panel">
      <div className="admin-panel-heading">
        <div>
          <h2>Purchase delivery</h2>
          <p>Current delivery records; status history is not fully tracked</p>
        </div>
        <Link href="/admin/orders" className="admin-text-link">
          Review orders <ArrowRight aria-hidden="true" size={14} />
        </Link>
      </div>
      <div
        className="admin-toolbar admin-overview-delivery-status"
        aria-label="Purchase delivery status counts"
      >
        {(
          [
            "PENDING",
            "SENDING",
            "SENT",
            "FAILED",
          ] as const
        ).map((status) => (
          <span
            className={`admin-commerce-status admin-commerce-status--${status.toLowerCase()}`}
            key={status}
          >
            {deliveryStatusLabels[status]} {data.deliveries.byStatus[status]}
          </span>
        ))}
      </div>
      {data.deliveries.attention.length ? (
        <ul className="admin-commerce-ordered">
          {data.deliveries.attention.map((delivery) => (
            <li key={delivery.orderId}>
              <Link href={`/admin/orders/${delivery.orderId}`}>
                <span>
                  <strong>{delivery.orderReference}</strong>
                  <small>
                    {delivery.customerName} · {delivery.customerEmail}
                  </small>
                </span>
                <span
                  className={`admin-commerce-status admin-commerce-status--${delivery.status.toLowerCase()}`}
                >
                  {deliveryStatusLabels[delivery.status]}
                </span>
                <span>
                  {delivery.attempts}{" "}
                  {delivery.attempts === 1 ? "attempt" : "attempts"} ·{" "}
                  {formatAdminTimestamp(delivery.timestamp)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No deliveries need attention"
          detail="Pending, in-progress, or failed delivery records will appear here."
        />
      )}
    </section>
  </>;
}
