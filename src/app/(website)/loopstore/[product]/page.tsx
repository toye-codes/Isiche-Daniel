import { notFound } from "next/navigation";
import { LoopDetailsPage } from "@/features/loops";
import { getPublishedLoopBySegment, getRelatedPublishedLoops } from "@/features/loops/server";

type LoopPageProps = { params: Promise<{ product: string }> };

export default async function LoopDetailsRoute({ params }: LoopPageProps) {
  const { product: segment } = await params;
  const product = await getPublishedLoopBySegment(segment);
  if (!product) notFound();
  const relatedProducts = await getRelatedPublishedLoops(product.id);
  return <LoopDetailsPage product={product} relatedProducts={relatedProducts} />;
}
