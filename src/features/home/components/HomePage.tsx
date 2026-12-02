import { ArtistIntroduction } from "./ArtistIntroduction";
import { FeaturedLoops } from "./FeaturedLoops";
import { FeaturedTutorials } from "./FeaturedTutorials";
import { FeaturedWork } from "./FeaturedWork";
import { HireMeCTA } from "./HireMeCTA";
import HeroSection from "./HeroSection";
import { getPublishedLoops } from "@/features/loops/server";

export async function HomePage({ artistName }: { artistName: string }) {
  const featuredLoops = await getPublishedLoops(3);
  return (
    <main>
      <HeroSection artistName={artistName} />
      <ArtistIntroduction artistName={artistName} />
      <FeaturedWork />
      <FeaturedLoops products={featuredLoops} />
      <FeaturedTutorials />
      <HireMeCTA />
    </main>
  );
}
