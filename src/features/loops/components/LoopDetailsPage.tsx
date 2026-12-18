import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Music2 } from "lucide-react";
import type { LoopProduct } from "../types/loop";
import { formatLoopPrice } from "../utils/loops";
import { LoopPreviewPlayer } from "./LoopPreviewPlayer";
// import { RelatedLoops } from "./RelatedLoops";

export function LoopDetailsPage({
  product,
  // relatedProducts,
}: {
  product: LoopProduct;
  relatedProducts: LoopProduct[];
}) {
  return (
    <main className="bg-[#FAFAF8] text-[#111111]">
      {/* Product hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-8 lg:pb-24">
        <Link
          href="/loopstore"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#77736F] transition-colors hover:text-[#80513E]">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Loopstore
        </Link>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Artwork */}
          <div
            className={`relative aspect-square overflow-hidden rounded-2xl bg-[#F2F1EE] loop-card__artwork--${product.artworkTone}`}>
            <Image
              src={product.artwork}
              alt={`${product.title} guitar loop artwork`}
              fill
              priority
              unoptimized={typeof product.artwork === "string"}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

            <span className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
              {product.format ?? "Format unavailable"}
            </span>

            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-6 pb-6 pt-20">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Guitar loop
              </p>
              <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {product.title}
              </p>
            </div>
          </div>

          {/* Product information */}
          <div className="max-w-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80513E]">
              The Loopstore / Product Details
            </p>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {product.title}
            </h1>

            <p className="mt-5 text-sm leading-7 text-[#77736F] sm:text-base">
              {product.description ?? "Product description to be added."}
            </p>

            <p className="mt-7 text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
              {formatLoopPrice(product.price)}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 border-y border-[#E5E2DD] py-6 sm:grid-cols-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77736F]">
                  BPM
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {product.bpm ?? "—"}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77736F]">
                  Key
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {product.key ?? "—"}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77736F]">
                  Length
                </p>
                <p className="mt-2 text-sm font-semibold">{product.duration}</p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#77736F]">
                  Format
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {product.format ?? "—"}
                </p>
              </div>
            </div>

            {product.price !== null ? (
              <Link
                className="mt-7 inline-flex w-full items-center justify-center gap-4 rounded-full bg-[#80513E] px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#B66A3C] sm:w-auto"
                href={`/checkout?productId=${encodeURIComponent(product.id)}`}
                aria-describedby="purchase-status">
                Get This Loop
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            ) : (
              <button
                className="mt-7 inline-flex w-full cursor-not-allowed items-center justify-center gap-4 rounded-full bg-[#E5E2DD] px-7 py-4 text-sm font-semibold text-[#77736F] sm:w-auto"
                type="button"
                disabled
                aria-describedby="purchase-status">
                Price unavailable
              </button>
            )}

            <p
              id="purchase-status"
              className="mt-4 text-xs leading-6 text-[#77736F]">
              {product.price !== null
                ? "Create your order now; payment will be the next step."
                : "This loop is not available for checkout."}
            </p>
          </div>
        </div>
      </section>

      {/* Audio preview */}
      <section className="bg-[#F2F1EE] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-start md:gap-16">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80513E]">
                Listen before you choose
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Audio Preview.
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-7 text-[#77736F]">
                Listen to the available preview and get a feel for the sound
                before choosing this loop for your next project.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E2DD] bg-white p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F1EE] text-[#80513E]">
                  <Music2 size={18} aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#111111]">
                    {product.title}
                  </p>
                  <p className="mt-1 text-xs text-[#77736F]">
                    Guitar loop preview
                  </p>
                </div>
              </div>

              <LoopPreviewPlayer product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* Product information */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80513E]">
              Know what you&apos;re getting
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              More About This Loop.
            </h2>
          </div>

          <div className="grid gap-10 border-t border-[#E5E2DD] pt-8 md:grid-cols-3 md:gap-12">
            <article>
              <h3 className="text-lg font-bold text-[#111111]">
                About This Sound
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#77736F]">
                {product.description ?? "Product description to be added."}
              </p>
            </article>

            <article>
              <h3 className="text-lg font-bold text-[#111111]">
                Sound Details
              </h3>

              <dl className="mt-5 grid gap-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#77736F]">Tempo</dt>
                  <dd className="font-medium">
                    {product.bpm === null ? "—" : `${product.bpm} BPM`}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-[#77736F]">Key</dt>
                  <dd className="font-medium">{product.key ?? "—"}</dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-[#77736F]">Duration</dt>
                  <dd className="font-medium">{product.duration}</dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-[#77736F]">Format</dt>
                  <dd className="font-medium">{product.format ?? "—"}</dd>
                </div>
              </dl>
            </article>

            <article>
              <h3 className="text-lg font-bold text-[#111111]">
                Usage &amp; Licensing
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#77736F]">
                {product.licensing ?? "Licensing information to be added."}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Related loops */}
      {/* <RelatedLoops products={relatedProducts} /> */}

      {/* Back link */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <Link
          href="/loopstore"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#77736F] transition-colors hover:text-[#80513E]">
          <ArrowLeft size={16} aria-hidden="true" />
          All loops
        </Link>
      </div>
    </main>
  );
}
