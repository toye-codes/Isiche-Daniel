import { ArtistCorner } from "./ArtistCorner";
import { ArtistIntroduction } from "./ArtistIntroduction";
import { ClosingCTA } from "./ClosingCTA";
import { FeaturedLoops } from "./FeaturedLoops";
import { FeaturedTutorials } from "./FeaturedTutorials";
import { FeaturedWork } from "./FeaturedWork";
import { HireMeCTA } from "./HireMeCTA";
import HeroSection from "./HeroSection";
import { getPublishedLoops } from "@/features/loops/server";

export async function HomePage() {
  const featuredLoops = await getPublishedLoops(3);
  return (
    <main>
      <HeroSection />
      <ArtistIntroduction />
      <ArtistCorner />
      <FeaturedLoops products={featuredLoops} />
      <FeaturedTutorials />
      <FeaturedWork />
      <HireMeCTA />
      <ClosingCTA />
    </main>
  );
}
