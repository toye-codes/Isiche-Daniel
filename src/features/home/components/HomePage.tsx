import { ArtistCorner } from "./ArtistCorner";
import { ArtistIntroduction } from "./ArtistIntroduction";
import { ClosingCTA } from "./ClosingCTA";
import { FeaturedLoops } from "./FeaturedLoops";
import { FeaturedTutorials } from "./FeaturedTutorials";
import { FeaturedWork } from "./FeaturedWork";
import { HireMeCTA } from "./HireMeCTA";
import { HeroPlaceholder } from "./HeroPlaceholder";

export function HomePage() {
  return (
    <main>
      <HeroPlaceholder />
      <ArtistIntroduction />
      <ArtistCorner />
      <FeaturedLoops />
      <FeaturedTutorials />
      <FeaturedWork />
      <HireMeCTA />
      <ClosingCTA />
    </main>
  );
}
