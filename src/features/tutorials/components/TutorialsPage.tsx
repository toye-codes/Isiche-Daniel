import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import { featuredTutorials } from "../data/featuredTutorials";
import { TutorialCard } from "./TutorialCard";

export function TutorialsPage() {
  const tutorials = featuredTutorials;
  return (
    <main>
      <section className="site-container tutorials-hero">
        <div className="tutorials-hero__copy">
          <p className="eyebrow">The Tutorials</p>
          <h1 className="text-page-heading">Learn the Guitar. One Lesson at a Time.</h1>
          <p className="text-body mt-6 max-w-2xl text-muted-foreground">
            Whether you&apos;re finding your footing or looking to refine your playing, explore practical guitar tutorials designed to help you understand, practise and develop your sound.
          </p>
          <a className="button button-primary mt-8" href="#tutorial-collection">Explore the lessons <ArrowDown aria-hidden="true" size={16} /></a>
        </div>
        <div className="tutorials-hero__visual" aria-hidden="true">
          <span className="tutorials-hero__word">LEARN<br />BY<br /><i>PLAYING</i></span>
          <span className="tutorials-hero__stamp">LESSONS / {String(tutorials.length).padStart(2, "0")}</span>
        </div>
      </section>

      <section id="tutorial-collection" className="tutorials-collection scroll-mt-24">
        <div className="site-container">
          <div className="featured-section__heading">
            <div>
              <p className="eyebrow">Explore the lessons</p>
              <h2 className="text-section-heading">Find Your Next Lesson.</h2>
            </div>
            <p className="text-body max-w-xl text-muted-foreground">
              Explore tutorials covering different aspects of guitar playing and find a lesson that matches what you want to learn.
            </p>
          </div>
          <div className="tutorial-grid tutorials-collection__grid mt-10">
            {tutorials.map((tutorial) => <TutorialCard key={tutorial.id} tutorial={tutorial} />)}
          </div>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <div className="closing-cta__inner">
          <div>
            <h2 className="text-section-heading">Ready to Play Something New?</h2>
            <p className="text-body">Find a tutorial, take your time with the lessons and keep building your skills one step at a time.</p>
          </div>
          <Link className="button button-secondary" href="#tutorial-collection">Explore the Tutorials <ArrowUp aria-hidden="true" size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
