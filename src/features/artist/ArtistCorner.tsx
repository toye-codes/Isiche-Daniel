import ArtistHero from "./components/ArtistHero";
import FeaturedWork from "./components/FeaturedWork";
import PerformanceShowcase from "./components/PerformanceShowcase";
import ArtistStory from "./components/ArtistStory";
import ArtistCTA from "./components/ArtistCTA";

export function ArtistCornerPage() {
  return (
    <main>
      <ArtistHero />
      {/* <FeaturedWork /> */}
      <PerformanceShowcase />
      <ArtistStory />
      <ArtistCTA />
    </main>
  );
}
