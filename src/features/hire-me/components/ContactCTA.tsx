"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function ContactCTA() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden bg-[#111111] px-5 py-16 text-white sm:px-8 md:py-20">
      <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 border-l-2 border-[#B3131B] pl-6 sm:flex-row sm:items-center sm:pl-10">
        <div><p className="mb-3 text-xs font-bold tracking-[0.2em] text-white/55 uppercase">The next step</p><h2 className="max-w-2xl font-display text-4xl leading-tight font-bold sm:text-5xl md:text-6xl">Good things start with a conversation.</h2></div>
        <Link href="#enquiry" className="inline-flex min-h-12 shrink-0 items-center gap-4 border border-white/30 px-5 py-3 text-sm font-semibold transition hover:border-[#B3131B] hover:bg-[#B3131B] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">Share your idea <span aria-hidden="true">↗</span></Link>
      </motion.div>
    </section>
  );
}
