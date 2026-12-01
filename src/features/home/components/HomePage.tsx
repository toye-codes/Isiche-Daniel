import { ArtistCorner } from "./ArtistCorner";
import { ArtistIntroduction } from "./ArtistIntroduction";
import { ClosingCTA } from "./ClosingCTA";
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
      <HeroSection />
      <ArtistIntroduction artistName={artistName} />
      <ArtistCorner artistName={artistName} />
      <FeaturedLoops products={featuredLoops} />
      <FeaturedTutorials />
      <FeaturedWork />
      <HireMeCTA />
      <ClosingCTA />
    </main>
  );
}
