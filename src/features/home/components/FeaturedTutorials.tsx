import Link from "next/link";
import { featuredTutorials, TutorialCard } from "@/features/tutorials";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";

export function FeaturedTutorials() {
  const content = homeCopy.tutorials;

  return (
    <section className="featured-section featured-tutorials" aria-labelledby="featured-tutorials-title">
      <div className="site-container">
        <div className="featured-section__heading">
          <SectionIntro id="featured-tutorials-title" eyebrow={content.eyebrow} heading={content.heading} description={content.description} />
          <Link className="text-link featured-section__text-link" href="/tutorials">
            Explore All Tutorials <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="tutorial-grid">
          {featuredTutorials.map((tutorial) => <TutorialCard key={tutorial.id} tutorial={tutorial} />)}
        </div>
        <div className="featured-section__mobile-cta">
          <Link className="button button-secondary" href="/tutorials">{content.cta} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
