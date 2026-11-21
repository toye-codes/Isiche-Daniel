import type { AdminNavItem } from "../types/admin";

export const adminNavigation: AdminNavItem[] = [
  { label: "Overview", href: "/admin", icon: "⌂" },
  { label: "Products", href: "/admin/products", icon: "▧" },
  { label: "Orders", href: "/admin/orders", icon: "▤" },
  { label: "Customers", href: "/admin/customers", icon: "♙" },
  { label: "Enquiries", href: "/admin/enquiries", icon: "✉" },
  { label: "Website content", href: "/admin/content", icon: "▣" },
  { label: "Notifications", href: "/admin/notifications", icon: "♢" },
  { label: "Settings", href: "/admin/settings", icon: "⚙" },
];
