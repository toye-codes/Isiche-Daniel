import { connection } from "next/server";
import { ProductsPage } from "@/features/admin";
export default async function Page() {
  await connection();
  return <ProductsPage />;
}
