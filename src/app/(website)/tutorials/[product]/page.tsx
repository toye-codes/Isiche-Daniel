import { notFound } from "next/navigation";
import { getTutorialBySegment, TutorialDetailsPage } from "@/features/tutorials";

type TutorialPageProps = { params: Promise<{ product: string }> };

export default async function TutorialDetailsRoute({ params }: TutorialPageProps) {
  const { product: segment } = await params;
  const tutorial = getTutorialBySegment(segment);
  if (!tutorial) notFound();
  return <TutorialDetailsPage tutorial={tutorial} />;
}
