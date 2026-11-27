import type { AdminMetric, AdminRecord } from "../types/admin";

// Backend integrations are not present yet. Keep the overview honest until real data exists.
export const dashboardMetrics: AdminMetric[] = [
  { label: "Total sales", value: "—", detail: "Awaiting store data", icon: "sales" },
  { label: "Orders", value: "—", detail: "Awaiting store data", icon: "orders" },
  { label: "Revenue", value: "—", detail: "Awaiting payment data", icon: "revenue" },
  { label: "Customers", value: "—", detail: "Awaiting store data", icon: "customers" },
  { label: "Open enquiries", value: "—", detail: "Awaiting enquiry data", icon: "enquiries" },
];

export const unavailableRecords: AdminRecord[] = [];
