import { notFound } from "next/navigation";
import { getTutorialBySlug, TutorialDetailsPage } from "@/features/tutorials";

type TutorialPageProps = { params: Promise<{ slug: string }> };

export default async function TutorialDetailsRoute({ params }: TutorialPageProps) {
  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);
  if (!tutorial) notFound();
  return <TutorialDetailsPage tutorial={tutorial} />;
}
