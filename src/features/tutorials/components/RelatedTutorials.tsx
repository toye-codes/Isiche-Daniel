"use client";

import { TutorialCard } from "./TutorialCard";
import { useRelatedTutorials } from "../hooks/useRelatedTutorials";

export function RelatedTutorials({ currentSlug }: { currentSlug: string }) {
  const tutorials = useRelatedTutorials(currentSlug);

  if (tutorials.length === 0) return null;

  return (
    <section className="bg-surface-muted py-section">
      <div className="site-container">
        <p className="eyebrow">Keep learning</p>
        <h2 className="text-section-heading">Keep Learning.</h2>
        <div className="tutorial-grid mt-10">
          {tutorials.map((tutorial) => <TutorialCard key={tutorial.id} tutorial={tutorial} />)}
        </div>
      </div>
    </section>
  );
}
