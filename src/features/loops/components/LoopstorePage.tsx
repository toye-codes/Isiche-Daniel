import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { LoopProduct } from "../types/loop";
import { LoopCard } from "./LoopCard";

import gig_setup from "@/images/profile/gig_setup.jpeg";

export function LoopstorePage({ products }: { products: LoopProduct[] }) {
  return (
    <main className="bg-[#FAFAF8] text-[#111111]">
      {/* Hero */}
      <section className="relative isolate w-full overflow-hidden text-[#FAF7F0]">
        <Image
          src={gig_setup}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Background overlays */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />

        {/* Decorative circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-48 h-96 w-96 rounded-full border border-white/15 sm:-right-20 sm:h-[600px] sm:w-[600px]"
        />

        <div className="relative z-10 mx-auto grid min-h-[520px] max-w-7xl items-center gap-10 px-4 py-14 sm:min-h-[580px] sm:px-6 sm:py-20 lg:min-h-[620px] lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          {/* Hero copy */}
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8C9B6]">
              The Loopstore
            </p>

            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Find Your Next Sound.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Explore a collection of guitar loops crafted to give your next
              musical idea a place to begin. Whether you&apos;re producing,
              writing or experimenting with sound, find the right textures to
              bring your ideas to life.
            </p>

            {/* Scroll indicator */}
            <a
              href="#loop-collection"
              className="group mt-10 inline-flex flex-col items-center gap-3"
              aria-label="Scroll down for more loops">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                For more loops
              </span>

              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/10 transition-colors duration-300 group-hover:bg-[#B66A3C] group-hover:border-[#B66A3C] animate-pulse">
                <ArrowDown
                  aria-hidden="true"
                  size={20}
                  className="animate-bounce text-white"
                />
              </span>
            </a>
          </div>

          {/* Featured loop - preserved */}
          <div
            className={`relative min-h-[260px] overflow-hidden rounded-2xl bg-[#34251F] sm:min-h-[340px] lg:min-h-[380px] ${
              products[0] ? "" : "flex items-center justify-center"
            }`}>
            {products[0] ? (
              <Image
                src={products[0].artwork}
                alt=""
                fill
                priority
                unoptimized={typeof products[0].artwork === "string"}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="rounded-2xl object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="text-center text-4xl font-bold leading-none tracking-tight text-white/80 sm:text-5xl">
                LOOP
                <br />
                STUDIES
              </span>
            )}

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <span className="absolute bottom-5 left-5 z-10 text-[10px] font-semibold uppercase tracking-widest text-white">
              {products[0]
                ? `Featured Loop / ${products[0].title}`
                : "Guitar Loops / Visual Placeholder"}
            </span>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section
        id="loop-collection"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80513E]">
                The Collection
              </p>

              <h2 className="mt-4 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Guitar Loops, Ready to Inspire.
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-[#77736F] sm:text-base md:justify-self-end">
              Find sounds worth building around. Explore the collection and
              discover your next creative starting point.
            </p>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <LoopCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm leading-7 text-[#77736F] sm:text-base">
              There are no loops available right now. Please check back soon.
            </p>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#252321] text-[#FAF7F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-7 border-t border-white/15 pt-10 sm:pt-12 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
            <div className="max-w-2xl">
              <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                A New Idea Starts with a Sound.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Find a guitar loop that fits your direction and start creating
                something of your own.
              </p>
            </div>

            <Link
              className="inline-flex w-fit items-center gap-5 rounded-full bg-[#80513E] px-7 py-4 text-xs font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#B66A3C]"
              href="#loop-collection">
              Explore the Collection
              <ArrowUp aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
