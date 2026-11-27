import { notFound } from "next/navigation";
import { LoopDetailsPage } from "@/features/loops";
import { getPublishedLoopBySlug, getRelatedPublishedLoops } from "@/features/loops/server";

type LoopPageProps = { params: Promise<{ slug: string }> };

export default async function LoopDetailsRoute({ params }: LoopPageProps) {
  const { slug } = await params;
  const product = await getPublishedLoopBySlug(slug);
  if (!product) notFound();
  const relatedProducts = await getRelatedPublishedLoops(product.id);
  return <LoopDetailsPage product={product} relatedProducts={relatedProducts} />;
}
