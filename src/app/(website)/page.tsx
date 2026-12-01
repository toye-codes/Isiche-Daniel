import { HomePage } from "@/features/home";
import { getPublicArtistSettings } from "@/features/artist/server";

export default async function PublicHomePage() {
  const { artistName } = await getPublicArtistSettings();
  return <HomePage artistName={artistName} />;
}
