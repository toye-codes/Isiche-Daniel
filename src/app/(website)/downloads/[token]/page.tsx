import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DownloadAccessPage } from "@/features/downloads/components/DownloadAccessPage";
import { resolveDownloadAccess } from "@/features/downloads/services/download-access";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your downloads",
  robots: { index: false, follow: false },
};

type DownloadPageProps = {
  params: Promise<{ token: string }>;
};

export default async function DownloadPage({ params }: DownloadPageProps) {
  const { token } = await params;
  const access = await resolveDownloadAccess(token);

  if (!access) {
    notFound();
  }

  return (
    <DownloadAccessPage
      token={token}
      orderReference={access.orderReference}
      expiresAt={access.expiresAt}
      items={access.items}
    />
  );
}
