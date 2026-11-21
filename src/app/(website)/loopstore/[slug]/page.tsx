import { notFound } from "next/navigation";
import { getLoopBySlug, LoopDetailsPage } from "@/features/loops";

type LoopPageProps = { params: Promise<{ slug: string }> };

export default async function LoopDetailsRoute({ params }: LoopPageProps) {
  const { slug } = await params;
  const product = getLoopBySlug(slug);
  if (!product) notFound();
  return <LoopDetailsPage product={product} />;
}
