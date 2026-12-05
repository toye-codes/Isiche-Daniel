import Link from "next/link";
import { getAdminCustomers } from "../../services/customers";
import { formatAdminTimestamp, formatMoney } from "../../utils/commerce";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { EmptyState } from "../shared/EmptyState";

export async function CustomersPage() {
  const customers = await getAdminCustomers();

  return (
    <>
      <AdminPageHeader
        title="Customers"
        description="View the people who have purchased from your store."
      />
      <div className="admin-panel admin-commerce-panel">
        <div className="admin-toolbar">
          <span className="admin-muted">
            {customers.length}{" "}
            {customers.length === 1 ? "customer" : "customers"}
          </span>
          <span className="admin-muted">
            Purchase totals include paid orders only
          </span>
        </div>

        {customers.length ? (
          <div className="admin-commerce-table-wrap">
            <table className="admin-commerce-table">
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Email</th>
                  <th scope="col">Phone</th>
                  <th scope="col">Orders</th>
                  <th scope="col">Lifetime value</th>
                  <th scope="col">Last purchase</th>
                  <th scope="col">
                    <span className="sr-only">Details</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <Link
                        className="admin-commerce-strong"
                        href={`/admin/customers/${customer.id}`}
                      >
                        {customer.fullName}
                      </Link>
                      <span className="admin-commerce-sub">
                        Since {formatAdminTimestamp(customer.createdAt)}
                      </span>
                    </td>
                    <td>
                      <a href={`mailto:${customer.email}`}>{customer.email}</a>
                    </td>
                    <td>{customer.phone ?? "—"}</td>
                    <td>
                      <span className="admin-commerce-strong">
                        {customer.orderCount}
                      </span>
                      <span className="admin-commerce-sub">
                        {customer.paidOrderCount} paid
                      </span>
                    </td>
                    <td>
                      {customer.paidTotals.length ? (
                        customer.paidTotals.map((total) => (
                          <span
                            className="admin-commerce-strong"
                            key={total.currency}
                          >
                            {formatMoney(total.amount, total.currency)}
                          </span>
                        ))
                      ) : (
                        <span className="admin-muted">
                          No completed purchases
                        </span>
                      )}
                    </td>
                    <td>
                      {customer.lastPaidAt
                        ? formatAdminTimestamp(customer.lastPaidAt)
                        : "—"}
                    </td>
                    <td>
                      <Link
                        className="admin-text-link"
                        href={`/admin/customers/${customer.id}`}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No customers yet"
            detail="Customers will appear here after a guest completes checkout."
          />
        )}
      </div>
    </>
  );
}
