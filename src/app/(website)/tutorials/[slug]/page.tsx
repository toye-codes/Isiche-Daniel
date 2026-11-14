import { PlannedPage } from "@/components/shared";

type TutorialPageProps = { params: Promise<{ slug: string }> };

export default async function TutorialDetailsPage({ params }: TutorialPageProps) {
  const { slug } = await params;
  return <PlannedPage eyebrow="TUTORIAL DETAILS" title="Tutorial preview" message={`[Tutorial details for ${slug}] will be added here.`} />;
}
