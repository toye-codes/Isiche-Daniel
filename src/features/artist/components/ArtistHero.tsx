"use client";

import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ArtistHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#111111] px-6 py-28 text-white sm:px-10 md:py-36 lg:px-20">
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#B3131B]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.span
          className="text-xs font-semibold tracking-[0.25em] text-[#D65A5F]"
          initial={reduce ? false : { opacity: 0, y: 15 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}>
          THE ARTIST`&apos`S CORNER
        </motion.span>

        <motion.h1
          className="mt-8 max-w-5xl font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          initial={reduce ? false : { opacity: 0, x: -35 }}
          animate={reduce ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease }}>
          Beyond the
          <span className="block text-[#B3131B]">strings.</span>
        </motion.h1>

        <motion.div
          className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease }}>
          <p className="max-w-xl text-base leading-8 text-white/65 sm:text-lg">
            A glimpse into the sounds, ideas and creative moments that define
            the work. Explore selected pieces from the artist`&apos`S musical journey.
          </p>

          <span className="text-xs tracking-[0.2em] text-white/45">
            MUSIC · EXPRESSION · CREATIVITY
          </span>
        </motion.div>
      </div>
    </section>
  );
}
