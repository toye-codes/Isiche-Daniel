import Link from "next/link";
import { notFound } from "next/navigation";
import { isDeliveryAttemptStale } from "@/features/downloads/services/deliver-order";
import { getAdminOrder } from "../../services/orders";
import {
  deliveryStatusLabels,
  formatAdminTimestamp,
  formatMoney,
  orderStatusLabels,
  paymentStatusLabels,
} from "../../utils/commerce";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { OrderDeliveryControl } from "./OrderDeliveryControl";

export async function OrderDetailPage({ id }: { id: string }) {
  const order = await getAdminOrder(id);
  if (!order) notFound();

  const delivery = order.delivery;
  const isStaleSending =
    delivery?.status === "SENDING" &&
    isDeliveryAttemptStale(delivery.lastAttemptAt);

  return (
    <>
      <AdminPageHeader
        title="Order details"
        description="Inspect the order, customer, payment attempts and delivery state."
        action={
          <Link className="admin-secondary-button" href="/admin/orders">
            Back to orders
          </Link>
        }
      />

      <div className="admin-commerce-detail-grid">
        <div className="admin-commerce-detail-main">
          <section className="admin-panel admin-commerce-section">
            <h2>Items</h2>
            <ul className="admin-commerce-items">
              {order.items.map((item) => (
                <li key={item.id}>
                  <div>
                    <span>
                      <strong>{item.productName}</strong>
                      <small>
                        {item.productType === "LOOP" ? "Loop" : "Tutorial"} ·{" "}
                        {item.quantity} ×{" "}
                        {formatMoney(item.unitPrice, order.currency)}
                      </small>
                    </span>
                    <span>{formatMoney(item.subtotal, order.currency)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="admin-commerce-total">
              <span>Order total</span>
              <strong>{formatMoney(order.totalAmount, order.currency)}</strong>
            </div>
          </section>

          <section className="admin-panel admin-commerce-section">
            <h2>Payment attempts</h2>
            <p className="admin-commerce-note">
              Order status is tracked separately from each payment attempt.
            </p>
            {order.payments.length ? (
              <ul className="admin-commerce-payments">
                {order.payments.map((payment) => (
                  <li key={payment.id}>
                    <div>
                      <span>
                        <span
                          className={`admin-commerce-status admin-commerce-status--${payment.status.toLowerCase()}`}
                        >
                          {paymentStatusLabels[payment.status]}
                        </span>
                        <small>
                          {payment.provider} · {payment.reference}
                        </small>
                        <small>
                          Started {formatAdminTimestamp(payment.createdAt)}
                        </small>
                        {payment.paidAt && (
                          <small>
                            Paid {formatAdminTimestamp(payment.paidAt)}
                          </small>
                        )}
                        {payment.failedAt && (
                          <small>
                            Failed {formatAdminTimestamp(payment.failedAt)}
                          </small>
                        )}
                        {payment.refundedAt && (
                          <small>
                            Refunded {formatAdminTimestamp(payment.refundedAt)}
                          </small>
                        )}
                        {payment.providerTransactionId && (
                          <small>
                            Transaction {payment.providerTransactionId}
                          </small>
                        )}
                      </span>
                      <span>
                        {formatMoney(payment.amount, payment.currency)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="admin-commerce-note">
                No payment attempts have been recorded for this order.
              </p>
            )}
          </section>

          <section className="admin-panel admin-commerce-section">
            <h2>Delivery</h2>
            {delivery ? (
              <dl className="admin-commerce-definitions">
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span
                      className={`admin-commerce-status admin-commerce-status--${delivery.status.toLowerCase()}`}
                    >
                      {deliveryStatusLabels[delivery.status]}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Attempts</dt>
                  <dd>{delivery.attempts}</dd>
                </div>
                <div>
                  <dt>Last attempt</dt>
                  <dd>
                    {delivery.lastAttemptAt
                      ? formatAdminTimestamp(delivery.lastAttemptAt)
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt>Sent</dt>
                  <dd>
                    {delivery.sentAt
                      ? formatAdminTimestamp(delivery.sentAt)
                      : "—"}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="admin-commerce-note">
                No delivery record exists yet. One is created when a paid order
                is delivered.
              </p>
            )}

            {delivery?.error && (
              <p className="admin-commerce-delivery-error" role="status">
                {delivery.error}
              </p>
            )}

            {order.status === "PAID" ? (
              <OrderDeliveryControl
                orderId={order.id}
                status={delivery?.status ?? null}
                isStale={isStaleSending}
              />
            ) : (
              <p className="admin-commerce-note">
                Delivery actions are available only for paid orders.
              </p>
            )}
          </section>
        </div>

        <aside className="admin-commerce-detail-side">
          <section className="admin-panel admin-commerce-section">
            <h2>Customer</h2>
            <dl className="admin-commerce-definitions">
              <div>
                <dt>Name</dt>
                <dd>
                  <Link href={`/admin/customers/${order.customer.id}`}>
                    {order.customer.fullName}
                  </Link>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${order.customer.email}`}>
                    {order.customer.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  {order.customer.phone ? (
                    <a href={`tel:${order.customer.phone}`}>
                      {order.customer.phone}
                    </a>
                  ) : (
                    "Not provided"
                  )}
                </dd>
              </div>
            </dl>
          </section>

          <section className="admin-panel admin-commerce-section">
            <h2>Order</h2>
            <dl className="admin-commerce-definitions">
              <div>
                <dt>Reference</dt>
                <dd>{order.reference}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <span
                    className={`admin-commerce-status admin-commerce-status--${order.status.toLowerCase()}`}
                  >
                    {orderStatusLabels[order.status]}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Placed</dt>
                <dd>{formatAdminTimestamp(order.createdAt)}</dd>
              </div>
              <div>
                <dt>Paid</dt>
                <dd>
                  {order.paidAt ? formatAdminTimestamp(order.paidAt) : "—"}
                </dd>
              </div>
              {order.cancelledAt && (
                <div>
                  <dt>Cancelled</dt>
                  <dd>{formatAdminTimestamp(order.cancelledAt)}</dd>
                </div>
              )}
              {order.refundedAt && (
                <div>
                  <dt>Refunded</dt>
                  <dd>{formatAdminTimestamp(order.refundedAt)}</dd>
                </div>
              )}
            </dl>
          </section>
        </aside>
      </div>
    </>
  );
}
