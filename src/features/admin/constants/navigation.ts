import type { AdminNavItem } from "../types/admin";

export const adminNavigation: AdminNavItem[] = [
  { label: "Overview", href: "/admin", icon: "overview" },
  { label: "Products", href: "/admin/products", icon: "products" },
  { label: "Orders", href: "/admin/orders", icon: "orders" },
  { label: "Customers", href: "/admin/customers", icon: "customers" },
  { label: "Enquiries", href: "/admin/enquiries", icon: "enquiries" },
  { label: "Notifications", href: "/admin/notifications", icon: "notifications" },
  { label: "Settings", href: "/admin/settings", icon: "settings" },
];
