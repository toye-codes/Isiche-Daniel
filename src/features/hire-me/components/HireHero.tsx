"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

import guitarImage from "@/images/hero_image_1.png";

export function HireHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[34rem] overflow-hidden bg-black text-white md:min-h-[38rem]">
      {/* Full background image */}
      <div className="absolute inset-0">
        <Image
          src={guitarImage}
          alt="Artist"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark overlays */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
      </div>

      {/* Decorative circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-20 z-10 aspect-square w-[38rem] max-w-[80vw] rounded-full border border-white/25"
      />

      <div className="site-container relative z-20 flex w-full items-center py-16 md:py-20">
        <div className="w-full md:w-1/2 md:pr-12">
          <motion.p
            className="eyebrow text-white/75"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              ease: easeSmooth,
            }}>
            Let&apos;s work together
          </motion.p>

          <motion.h1
            className="mb-8 mt-6 font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight sm:text-6xl md:text-6xl lg:text-7xl"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{
              duration: motionDuration.image,
              delay: 0.1,
              ease: easeSmooth,
            }}>
            <span className="block">Let&apos;s make</span>
            <span className="block">something</span>
            <span className="block">happen.</span>
          </motion.h1>

          <motion.div
            className="max-w-xl border-t border-white/25 pt-6"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              delay: 0.2,
              ease: easeSmooth,
            }}>
            <p className="text-body m-0 text-white/75">
              Whether it&apos;s a live performance, a studio session or a
              creative collaboration, let&apos;s talk about what we can create
              together.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                href="#enquiry"
                className="inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-300 bg-[#75472F] hover:bg-[#111111] ">
                Tell me about your project
                <ArrowDown size={16} aria-hidden="true" />
              </Link>

              <span className="text-sm text-white/65">
                Availability discussed per project
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
