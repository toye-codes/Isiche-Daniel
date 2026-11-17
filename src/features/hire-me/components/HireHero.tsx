"use client";

import Image from "next/image";
import Link from "next/link";
import guitarImage from "@/images/hero_image_1.png";
import { motion, useReducedMotion } from "motion/react";

export function HireHero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden bg-[#111111] text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_45%,rgba(179,19,27,0.28),transparent_52%)]" />
      <div className="mx-auto grid min-h-[36rem] max-w-7xl items-center gap-8 px-5 py-20 sm:px-8 md:min-h-[42rem] md:grid-cols-[1.1fr_0.9fr] md:px-12 lg:px-16">
        <motion.div initial={reduce ? false : { opacity: 0, y: 22 }} animate={reduce ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-white/65 uppercase"><span className="h-2 w-2 rounded-full bg-[#B3131B]" /> Let’s work together</p>
          <h1 className="max-w-3xl font-display text-6xl leading-[0.9] font-bold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">Let’s make<br /><span className="text-[#e34a50]">something</span><br />happen.</h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">Whether it’s a live performance, a studio session or a creative collaboration, let’s talk about what we can create together.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="#enquiry" className="inline-flex min-h-14 items-center gap-5 bg-[#B3131B] px-6 py-4 text-sm font-bold tracking-wide text-white transition hover:bg-[#d32630] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Tell me about your project <span aria-hidden="true">↓</span></Link>
            <span className="text-sm text-white/60">Availability discussed per project</span>
          </div>
        </motion.div>
        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={reduce ? undefined : { opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto h-[22rem] w-full max-w-md md:h-[34rem]">
          <div className="absolute inset-x-8 top-8 bottom-5 rounded-full bg-[#B3131B]/20 blur-3xl" />
          <Image src={guitarImage} alt="Black electric guitar, ready for the next project" fill priority sizes="(max-width: 768px) 90vw, 40vw" className="object-contain drop-shadow-[0_20px_45px_rgba(179,19,27,0.2)]" />
          <span className="absolute right-0 bottom-5 font-display text-sm font-semibold tracking-[0.24em] text-white/45 uppercase">Sound. Story. Collaboration.</span>
        </motion.div>
      </div>
    </section>
  );
}
