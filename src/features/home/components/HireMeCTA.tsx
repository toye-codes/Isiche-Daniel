import Link from "next/link";
import { homeCopy } from "../data/homeCopy";

export function HireMeCTA() {
  const content = homeCopy.hire;

  return (
    <section className="hire-cta" data-theme="dark" aria-labelledby="hire-cta-title">
      <div className="site-container hire-cta__inner">
        <div className="hire-cta__copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="hire-cta-title" className="text-section-heading">{content.heading}</h2>
          <p className="text-body">{content.description}</p>
        </div>
        <Link className="button button-primary" href="/hire-me">
          {content.cta} <span aria-hidden="true">↗</span>
        </Link>
        <span className="hire-cta__index" aria-hidden="true">LET&apos;S TALK / 07</span>
      </div>
    </section>
  );
}
