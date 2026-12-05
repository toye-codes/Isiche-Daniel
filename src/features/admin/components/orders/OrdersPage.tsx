import Link from "next/link";
import { getAdminOrders } from "../../services/orders";
import {
  deliveryStatusLabels,
  formatAdminTimestamp,
  formatMoney,
  formatOrderItemsPreview,
  orderStatusLabels,
  summarizePayments,
  totalItemQuantity,
} from "../../utils/commerce";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";

export async function OrdersPage() {
  const orders = await getAdminOrders();

  return (
    <>
      <AdminPageHeader
        title="Orders"
        description="Review purchases, payment activity and order status."
      />
      <div className="admin-panel admin-commerce-panel">
        <div className="admin-toolbar">
          <span className="admin-muted">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </span>
          <span className="admin-muted">
            Order status and payment attempts are tracked separately
          </span>
        </div>

        {orders.length ? (
          <div className="admin-commerce-table-wrap">
            <table className="admin-commerce-table">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Items</th>
                  <th scope="col">Total</th>
                  <th scope="col">Order status</th>
                  <th scope="col">Payment</th>
                  <th scope="col">Delivery</th>
                  <th scope="col">
                    <span className="sr-only">Details</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const payment = summarizePayments(order.payments);
                  const itemCount = totalItemQuantity(order.items);

                  return (
                    <tr key={order.id}>
                      <td>
                        <Link
                          className="admin-commerce-strong"
                          href={`/admin/orders/${order.id}`}
                        >
                          {order.reference}
                        </Link>
                        <span className="admin-commerce-sub">
                          {formatAdminTimestamp(order.createdAt)}
                        </span>
                      </td>
                      <td>
                        <span className="admin-commerce-strong">
                          {order.customer.fullName}
                        </span>
                        <span className="admin-commerce-sub">
                          {order.customer.email}
                        </span>
                      </td>
                      <td>
                        {formatOrderItemsPreview(order.items)}
                        <span className="admin-commerce-sub">
                          {itemCount} {itemCount === 1 ? "item" : "items"}
                        </span>
                      </td>
                      <td>
                        <span className="admin-commerce-strong">
                          {formatMoney(order.totalAmount, order.currency)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`admin-commerce-status admin-commerce-status--${order.status.toLowerCase()}`}
                        >
                          {orderStatusLabels[order.status]}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`admin-commerce-status admin-commerce-status--${payment.modifier}`}
                        >
                          {payment.label}
                        </span>
                        <span className="admin-commerce-sub">
                          {payment.attempts}{" "}
                          {payment.attempts === 1 ? "attempt" : "attempts"}
                        </span>
                      </td>
                      <td>
                        {order.delivery ? (
                          <>
                            <span
                              className={`admin-commerce-status admin-commerce-status--${order.delivery.status.toLowerCase()}`}
                            >
                              {deliveryStatusLabels[order.delivery.status]}
                            </span>
                            <span className="admin-commerce-sub">
                              {order.delivery.attempts}{" "}
                              {order.delivery.attempts === 1
                                ? "attempt"
                                : "attempts"}
                            </span>
                          </>
                        ) : (
                          <span className="admin-commerce-status admin-commerce-status--none">
                            Not created
                          </span>
                        )}
                      </td>
                      <td>
                        <Link
                          className="admin-text-link"
                          href={`/admin/orders/${order.id}`}
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No orders yet"
            detail="Orders will appear here after a customer completes guest checkout."
          />
        )}
      </div>
    </>
  );
}
