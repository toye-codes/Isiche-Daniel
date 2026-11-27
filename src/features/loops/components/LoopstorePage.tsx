import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { LoopProduct } from "../types/loop";
import { LoopCard } from "./LoopCard";

export function LoopstorePage({ products }: { products: LoopProduct[] }) {
  return (
    <main>
      <section className="site-container grid min-h-[25rem] items-center gap-8 py-section md:min-h-[31rem] md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        <div className="max-w-3xl">
          <p className="eyebrow">The Loopstore</p>
          <h1 className="text-page-heading">Find Your Next Sound.</h1>
          <p className="text-body mt-6 max-w-2xl text-muted-foreground">
            Explore a collection of guitar loops crafted to give your next musical idea a place to begin. Whether you&apos;re producing, writing or experimenting with sound, find the right textures to bring your ideas to life.
          </p>
          <a className="button button-primary mt-8" href="#loop-collection">Explore the Collection <ArrowDown aria-hidden="true" size={16} /></a>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-panel bg-surface-muted md:block">
          {products[0] ? <Image src={products[0].artwork} alt="" fill priority unoptimized={typeof products[0].artwork === "string"} sizes="(max-width: 760px) 0px, 40vw" className="loop-card__image" /> : null}
          <span className="absolute inset-0 bg-black/10" aria-hidden="true" />
          <span className="absolute bottom-5 left-5 rounded-sm bg-background/90 px-3 py-2 text-label">SOUNDS TO BUILD ON</span>
        </div>
      </section>

      <section id="loop-collection" className="featured-section featured-loops scroll-mt-24">
        <div className="site-container">
          <div className="featured-section__heading">
            <div>
              <p className="eyebrow">The Collection</p>
              <h2 className="text-section-heading">Guitar Loops, Ready to Inspire.</h2>
            </div>
            <p className="text-body max-w-xl text-muted-foreground">
              Find sounds worth building around. Explore the collection and discover your next creative starting point.
            </p>
          </div>
          {products.length > 0 ? (
            <div className="loop-grid">
              {products.map((product) => <LoopCard key={product.id} product={product} />)}
            </div>
          ) : (
            <p className="text-body mt-8 text-muted-foreground">There are no loops available right now. Please check back soon.</p>
          )}
        </div>
      </section>

      <section className="site-container closing-cta">
        <div className="closing-cta__inner">
          <div>
            <h2 className="text-section-heading">A New Idea Starts with a Sound.</h2>
            <p className="text-body">Find a guitar loop that fits your direction and start creating something of your own.</p>
          </div>
          <Link className="button button-secondary" href="#loop-collection">Explore the Collection <ArrowUp aria-hidden="true" size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
