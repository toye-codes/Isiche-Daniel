import { AdminLoginPage } from "@/features/admin";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return <AdminLoginPage error={error} />;
}
