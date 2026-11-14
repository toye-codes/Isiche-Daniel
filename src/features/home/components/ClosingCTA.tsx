import Link from "next/link";
import { homeCopy } from "../data/homeCopy";

export function ClosingCTA() {
  const content = homeCopy.closing;

  return (
    <section className="closing-cta" aria-labelledby="closing-cta-title">
      <div className="site-container closing-cta__inner">
        <div>
          <p className="eyebrow">THE NEXT IDEA IS YOURS</p>
          <h2 id="closing-cta-title" className="text-section-heading">{content.heading}</h2>
          <p className="text-body">{content.description}</p>
        </div>
        <Link className="button button-primary" href="/loopstore">
          {content.cta} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
