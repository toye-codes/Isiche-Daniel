import { LoopstorePage } from "@/features/loops";
import { getPublishedLoops } from "@/features/loops/server";

export default async function LoopstoreRoute() {
  const products = await getPublishedLoops();
  return <LoopstorePage products={products} />;
}
