import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/layout";
import { getPublicArtistSettings } from "@/features/artist/server";
import { socialLinks as configuredSocialLinks } from "@/config/site-navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { artistName } = await getPublicArtistSettings();
  return { title: `${artistName} — Guitar, sound & expression` };
}

export default async function WebsiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const artistSettings = await getPublicArtistSettings();
  const socialLinks = configuredSocialLinks
    .map((link) => ({
      ...link,
      href: link.label === "Instagram"
        ? artistSettings.instagramUrl
        : link.label === "YouTube"
          ? artistSettings.youtubeUrl
          : link.href,
    }))
    .filter((link) => link.href.length > 0);

  return (
    <div className="website-shell">
      <SiteHeader artistName={artistSettings.artistName} />
      {children}
      <SiteFooter
        artistName={artistSettings.artistName}
        contactEmail={artistSettings.contactEmail}
        socialLinks={socialLinks}
      />
    </div>
  );
}
