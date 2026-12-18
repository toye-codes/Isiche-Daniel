"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export function ContactCTA() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden bg-[#80513E] py-16 text-[#FAF7F0] lg:py-20"
      data-theme="dark">
      {/* Decorative circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-80 h-[650px] w-[650px] rounded-full border border-white/10 md:-right-24 md:-top-96 md:h-[850px] md:w-[850px]"
      />

      <motion.div
        className="site-container relative z-10"
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: motionDuration.editorial,
          ease: easeSmooth,
        }}>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div className="max-w-3xl">
            <p className="mb-6 text-base font-semibold sm:text-lg">
              The next step
            </p>

            <h2 className="m-0 max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              Good things start with a conversation.
            </h2>
          </div>

          <Link
            href="#enquiry"
            className="inline-flex w-fit items-center justify-center gap-6 rounded-full bg-[#111111] px-7 py-5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#B66A3C] sm:px-9">
            Work with the artist
            <ArrowUpRight aria-hidden="true" size={20} />
          </Link>
        </div>

        <p className="mt-12 text-xs font-semibold uppercase tracking-wider text-white/65">
          Let&apos;s talk / 07
        </p>
      </motion.div>
    </section>
  );
}
