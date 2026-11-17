"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function ArtistCTA() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-[#B3131B] px-6 py-24 text-white sm:px-10 md:py-32 lg:px-20">
      <motion.div
        className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end"
        initial={reduce ? false : { opacity: 0, y: 25 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}>
        <div>
          <span className="text-xs font-semibold tracking-[0.2em] text-white/65">
            LET`&apos`S CREATE SOMETHING
          </span>

          <h2 className="mt-6 max-w-3xl font-display text-5xl font-bold leading-tight sm:text-6xl md:text-7xl">
            Have a project in mind?
          </h2>

          <p className="mt-6 max-w-lg leading-7 text-white/75">
            Interested in working together, booking a performance or starting a
            creative collaboration? Let`&apos`S talk.
          </p>
        </div>

        <Link
          href="/hire-me"
          className="inline-flex w-fit items-center gap-4 border-b border-white/70 pb-3 text-sm font-semibold transition-all duration-300 hover:gap-7">
          GET IN TOUCH
          <span className="text-xl">↗</span>
        </Link>
      </motion.div>
    </section>
  );
}
