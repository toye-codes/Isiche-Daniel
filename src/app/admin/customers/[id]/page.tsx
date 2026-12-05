import { CustomerDetailPage } from "@/features/admin";
import { requireAdmin } from "@/lib/auth/admin";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  return <CustomerDetailPage id={id} />;
}
