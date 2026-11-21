import type { AdminMetric, AdminRecord } from "../types/admin";

// Backend integrations are not present yet. Keep the overview honest until real data exists.
export const dashboardMetrics: AdminMetric[] = [
  { label: "Total sales", value: "—", detail: "Awaiting store data", icon: "↗" },
  { label: "Orders", value: "—", detail: "Awaiting store data", icon: "▤" },
  { label: "Revenue", value: "—", detail: "Awaiting payment data", icon: "$" },
  { label: "Customers", value: "—", detail: "Awaiting store data", icon: "♙" },
  { label: "Open enquiries", value: "—", detail: "Awaiting enquiry data", icon: "✉" },
];

export const unavailableRecords: AdminRecord[] = [];
