import { CustomerDetailPage } from "@/features/admin";
import { requireAdmin } from "@/lib/auth/admin";

export default async function Page() {
  await requireAdmin();
  return <CustomerDetailPage />;
}
