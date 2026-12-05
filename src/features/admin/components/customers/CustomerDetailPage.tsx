import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdminCustomer } from "../../services/customers";
import {
  formatAdminTimestamp,
  formatMoney,
  orderStatusLabels,
} from "../../utils/commerce";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";

export async function CustomerDetailPage({ id }: { id: string }) {
  const customer = await getAdminCustomer(id);
  if (!customer) notFound();

  return (
    <>
      <AdminPageHeader
        title="Customer details"
        description="Customer information and purchase history."
        action={
          <Link className="admin-secondary-button" href="/admin/customers">
            Back to customers
          </Link>
        }
      />

      <div className="admin-commerce-detail-grid">
        <section className="admin-panel admin-commerce-section">
          <h2>Purchase history</h2>
          {customer.orders.length ? (
            <ul className="admin-commerce-ordered">
              {customer.orders.map((order) => (
                <li key={order.id}>
                  <Link href={`/admin/orders/${order.id}`}>
                    <span>
                      <strong>{order.reference}</strong>
                      <small>
                        {order.itemCount}{" "}
                        {order.itemCount === 1 ? "item" : "items"} ·{" "}
                        {formatAdminTimestamp(order.createdAt)}
                      </small>
                      <small>Payment: {order.paymentSummary.label}</small>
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
              detail="This customer has not placed any orders."
            />
          )}
        </section>

        <aside className="admin-commerce-detail-side">
          <section className="admin-panel admin-commerce-section">
            <h2>Profile</h2>
            <dl className="admin-commerce-definitions">
              <div>
                <dt>Name</dt>
                <dd>{customer.fullName}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${customer.email}`}>{customer.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  {customer.phone ? (
                    <a href={`tel:${customer.phone}`}>{customer.phone}</a>
                  ) : (
                    "Not provided"
                  )}
                </dd>
              </div>
              <div>
                <dt>Customer since</dt>
                <dd>{formatAdminTimestamp(customer.createdAt)}</dd>
              </div>
            </dl>
          </section>

          <section className="admin-panel admin-commerce-section">
            <h2>Purchase summary</h2>
            <dl className="admin-commerce-definitions">
              <div>
                <dt>Orders</dt>
                <dd>{customer.orderCount}</dd>
              </div>
              <div>
                <dt>Paid orders</dt>
                <dd>{customer.paidOrderCount}</dd>
              </div>
              <div>
                <dt>Lifetime value</dt>
                <dd>
                  {customer.paidTotals.length ? (
                    customer.paidTotals.map((total) => (
                      <span
                        className="admin-commerce-money-line"
                        key={total.currency}
                      >
                        {formatMoney(total.amount, total.currency)}
                      </span>
                    ))
                  ) : (
                    "No completed purchases"
                  )}
                </dd>
              </div>
              <div>
                <dt>Last purchase</dt>
                <dd>
                  {customer.lastPaidAt
                    ? formatAdminTimestamp(customer.lastPaidAt)
                    : "—"}
                </dd>
              </div>
            </dl>
            <p className="admin-commerce-note">
              Lifetime value counts paid orders only; pending, cancelled and
              refunded orders are excluded.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
