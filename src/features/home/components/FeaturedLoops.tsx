import Link from "next/link";
import { featuredLoops, LoopCard } from "@/features/loops";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";

export function FeaturedLoops() {
  const content = homeCopy.loops;

  return (
    <section className="featured-section featured-loops" aria-labelledby="featured-loops-title">
      <div className="site-container">
        <div className="featured-section__heading">
          <SectionIntro id="featured-loops-title" eyebrow={content.eyebrow} heading={content.heading} description={content.description} />
          <Link className="text-link featured-section__text-link" href="/loopstore">
            Explore All Loops <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="loop-grid">
          {featuredLoops.map((product) => <LoopCard key={product.id} product={product} />)}
        </div>
        <div className="featured-section__mobile-cta">
          <Link className="button button-secondary" href="/loopstore">{content.cta} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
