import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Tutorial } from "../types/tutorial";
import { formatTutorialPrice } from "../utils/tutorials";
import { RelatedTutorials } from "./RelatedTutorials";

export function TutorialDetailsPage({ tutorial }: { tutorial: Tutorial }) {
  return (
    <main>
      <section className="site-container grid gap-10 py-12 md:grid-cols-2 md:items-center md:gap-16 md:py-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-surface-muted">
          <Image src={tutorial.thumbnail} alt={`${tutorial.title} tutorial artwork`} fill priority sizes="(max-width: 760px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <p className="eyebrow">Guitar tutorial</p>
          <h1 className="text-page-heading">{tutorial.title}</h1>
          <p className="text-body mt-5 text-muted-foreground">{tutorial.description ?? "Product description to be added."}</p>
          <dl className="mt-8 grid grid-cols-2 gap-5 border-y border-border py-5">
            <div><dt className="text-label text-muted-foreground">Skill level</dt><dd className="mt-2 font-semibold">{tutorial.skillLevel}</dd></div>
            <div><dt className="text-label text-muted-foreground">Duration</dt><dd className="mt-2 font-semibold">{tutorial.duration}</dd></div>
          </dl>
          <p className="mt-7 font-display text-4xl font-bold">{formatTutorialPrice(tutorial.price)}</p>
          <button className="button button-primary mt-5 w-full sm:w-auto" type="button" disabled aria-describedby="purchase-status">Get This Tutorial</button>
          <p id="purchase-status" className="text-small mt-3 text-muted-foreground">Purchases are not available yet.</p>
        </div>
      </section>

      <section className="border-y border-border py-section">
        <div className="site-container grid gap-10 md:grid-cols-3 md:gap-12">
          <article><h2 className="text-subheading">What You&apos;ll Learn</h2><p className="text-body mt-4 text-muted-foreground">{tutorial.description ?? "Tutorial learning details to be added."}</p></article>
          <article><h2 className="text-subheading">What&apos;s Included</h2><p className="text-body mt-4 text-muted-foreground">{tutorial.included?.length ? tutorial.included.join("; ") : "Download contents to be added."}</p></article>
          <article><h2 className="text-subheading">Is This Tutorial for You?</h2><p className="text-body mt-4 text-muted-foreground">This tutorial is marked for {tutorial.skillLevel.toLowerCase()} players.</p></article>
        </div>
      </section>
      <RelatedTutorials currentSlug={tutorial.slug} />
      <div className="site-container py-8"><Link href="/tutorials" className="text-link"><ArrowLeft aria-hidden="true" size={16} /> All tutorials</Link></div>
    </main>
  );
}
