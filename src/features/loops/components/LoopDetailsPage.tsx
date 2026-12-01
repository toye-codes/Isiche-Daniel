import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { LoopProduct } from "../types/loop";
import { formatLoopPrice } from "../utils/loops";
import { LoopPreviewPlayer } from "./LoopPreviewPlayer";
import { RelatedLoops } from "./RelatedLoops";

export function LoopDetailsPage({ product, relatedProducts }: { product: LoopProduct; relatedProducts: LoopProduct[] }) {
  return (
    <main>
      <section className="site-container grid gap-10 py-12 md:grid-cols-2 md:items-center md:gap-16 md:py-20">
        <div className={`relative aspect-[4/3] overflow-hidden rounded-panel bg-surface-muted loop-card__artwork--${product.artworkTone}`}>
          <Image src={product.artwork} alt={`${product.title} guitar loop artwork`} fill priority unoptimized={typeof product.artwork === "string"} sizes="(max-width: 760px) 100vw, 50vw" className="loop-card__image" />
          <span className="loop-card__format absolute right-4 top-4">{product.format ?? "—"}</span>
        </div>
        <div>
          <p className="eyebrow">Guitar loop</p>
          <h1 className="text-page-heading">{product.title}</h1>
          <p className="text-body mt-5 text-muted-foreground">{product.description ?? "Product description to be added."}</p>
          <p className="mt-7 font-display text-4xl font-bold">{formatLoopPrice(product.price)}</p>
          <dl className="loop-card__metadata mt-5 border-y border-border py-5" aria-label="Sound details">
            <div><dt>BPM</dt><dd>{product.bpm ?? "—"}</dd></div>
            <div><dt>Key</dt><dd>{product.key ?? "—"}</dd></div>
            <div><dt>Length</dt><dd>{product.duration}</dd></div>
            <div><dt>Format</dt><dd>{product.format ?? "—"}</dd></div>
          </dl>
          {product.price !== null ? (
            <Link className="button button-primary mt-5 w-full sm:w-auto" href={`/checkout?productId=${encodeURIComponent(product.id)}`} aria-describedby="purchase-status">
              Get This Loop
            </Link>
          ) : (
            <button className="button button-primary mt-5 w-full sm:w-auto" type="button" disabled aria-describedby="purchase-status">Price unavailable</button>
          )}
          <p id="purchase-status" className="text-small mt-3 text-muted-foreground">
            {product.price !== null ? "Create your order now; payment will be the next step." : "This loop is not available for checkout."}
          </p>
        </div>
      </section>

      <section className="site-container pb-12">
        <div className="max-w-3xl">
          <h2 className="text-subheading">Audio Preview</h2>
          <p className="text-small mb-4 mt-2 text-muted-foreground">Listen to the available preview before choosing a loop.</p>
          <LoopPreviewPlayer product={product} />
        </div>
      </section>

      <section className="border-y border-border py-section">
        <div className="site-container grid gap-10 md:grid-cols-3 md:gap-12">
          <article><h2 className="text-subheading">About This Sound</h2><p className="text-body mt-4 text-muted-foreground">{product.description ?? "Product description to be added."}</p></article>
          <article>
            <h2 className="text-subheading">Sound Details</h2>
            <dl className="mt-4 grid gap-3 text-small">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Tempo</dt><dd>{product.bpm === null ? "—" : `${product.bpm} BPM`}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Key</dt><dd>{product.key ?? "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Duration</dt><dd>{product.duration}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Format</dt><dd>{product.format ?? "—"}</dd></div>
            </dl>
          </article>
          <article><h2 className="text-subheading">Usage &amp; Licensing</h2><p className="text-body mt-4 text-muted-foreground">{product.licensing ?? "Licensing information to be added."}</p></article>
        </div>
      </section>
      <RelatedLoops products={relatedProducts} />
      <div className="site-container py-8"><Link href="/loopstore" className="text-link"><ArrowLeft aria-hidden="true" size={16} /> All loops</Link></div>
    </main>
  );
}
