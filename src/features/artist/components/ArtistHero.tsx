"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

import gig_setup from "@/images/profile/gig_setup.jpeg";

export default function ArtistHero() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate flex min-h-[38rem] overflow-hidden bg-black text-white md:min-h-[34rem]"
      data-theme="dark">
      {/* Full background image */}
      <div className="absolute inset-0">
        <Image
          src={gig_setup}
          alt="Artist performance setup"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Additional gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
      </div>

      {/* Decorative circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-40 z-10 aspect-square w-[min(50vw,38rem)] rounded-full border border-white/25"
      />

      <div className="site-container relative z-20 flex w-full items-center py-20">
        <div className="w-full md:w-1/2 md:pr-12">
          <motion.p
            className="eyebrow text-white/75"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              ease: easeSmooth,
            }}>
            The Artist&apos;s Corner
          </motion.p>

          <motion.h1
            className="text-page-heading mb-10 mt-6 max-w-none text-[clamp(3.5rem,10vw,8rem)] uppercase leading-[0.85]"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{
              duration: motionDuration.image,
              delay: 0.1,
              ease: easeSmooth,
            }}>
            <span className="block whitespace-nowrap text-white">Beyond</span>
            <span className="block whitespace-nowrap text-white">
              The <span className="text-[#B66A3C]">Strings.</span>
            </span>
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
              A glimpse into the sounds, ideas and creative moments that define
              the work. Explore selected pieces from the artist&apos;s musical
              journey.
            </p>

            <p className="text-label mt-6 text-white/65">
              Music · Expression · Creativity
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
