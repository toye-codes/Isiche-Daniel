"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { homeCopy } from "../data/homeCopy";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function HireMeCTA() {
  const content = homeCopy.hire;
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden bg-[#75472F]/95 py-10 text-[#FAFAF8] sm:py-20 lg:py-28"
      aria-labelledby="hire-cta-title">
      {/* Decorative circle */}
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/15 sm:-right-12 sm:-top-28 sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      <motion.div
        className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-16 lg:px-10"
        variants={staggerContainer(0.12, 0.05)}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.25 }}>
        <motion.div variants={fadeUp}>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#E4B49A]">
            {content.eyebrow}
          </p>

          <h2
            id="hire-cta-title"
            className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#FAFAF8] sm:text-5xl lg:text-7xl">
            {content.heading}
          </h2>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F0E5DE] sm:text-lg">
            {content.description}
          </p>
        </motion.div>

        <motion.div variants={fadeUp}>
          <motion.span
            whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            style={{ display: "inline-flex" }}>
            <Link href="/hire-me">
              <span className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#111111] px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gray-600">
                {content.cta}
                <ArrowRight aria-hidden="true" size={16} />
              </span>
            </Link>
          </motion.span>
        </motion.div>

        <motion.span
          className="text-xs font-semibold tracking-[0.18em] text-[#E4B49A]"
          aria-hidden="true"
          variants={fadeUp}>
          LET&apos;S TALK / 07
        </motion.span>
      </motion.div>
    </section>
  );
}
