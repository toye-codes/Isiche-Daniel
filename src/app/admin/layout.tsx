import type { ReactNode } from "react";
import { AdminShell } from "@/features/admin";
import "./admin.css";
import "./admin-security.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
