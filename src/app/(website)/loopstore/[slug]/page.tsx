import { PlannedPage } from "@/components/shared";

type LoopPageProps = { params: Promise<{ slug: string }> };

export default async function LoopDetailsPage({ params }: LoopPageProps) {
  const { slug } = await params;
  return <PlannedPage eyebrow="LOOP DETAILS" title="Loop preview" message={`[Loop details for ${slug}] will be added here.`} />;
}
