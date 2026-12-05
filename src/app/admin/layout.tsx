import type { ReactNode } from "react";
import { AdminShell } from "@/features/admin";
import { AdminUploadProvider } from "@/features/admin/components/uploads/UploadManager";
import "./admin.css";
import "./admin-enquiries.css";
import "./admin-commerce.css";
import "./admin-notifications.css";
import "./admin-security.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminUploadProvider><AdminShell>{children}</AdminShell></AdminUploadProvider>;
}
