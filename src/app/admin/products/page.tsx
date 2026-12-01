import { connection } from "next/server";
import { ProductsPage } from "@/features/admin";
import { requireAdmin } from "@/lib/auth/admin";

export default async function Page() {
  await connection();
  await requireAdmin();
  return <ProductsPage />;
}
