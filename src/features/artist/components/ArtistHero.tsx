"use client";

import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export default function ArtistHero() {
  const reduce = useReducedMotion();

  return (
    <section className="artist-hero" data-theme="dark">
      <div className="site-container artist-hero__inner">
        <motion.p className="eyebrow artist-hero__eyebrow" initial={reduce ? false : { opacity: 0, y: 12 }} animate={reduce ? undefined : { opacity: 1, y: 0 }} transition={{ duration: motionDuration.editorial, ease: easeSmooth }}>
          The Artist&apos;s Corner
        </motion.p>
        <motion.h1 className="text-page-heading artist-hero__title" initial={reduce ? false : { opacity: 0, x: -24 }} animate={reduce ? undefined : { opacity: 1, x: 0 }} transition={{ duration: motionDuration.image, delay: 0.1, ease: easeSmooth }}>
          Beyond the <span>strings.</span>
        </motion.h1>
        <motion.div className="artist-hero__footer" initial={reduce ? false : { opacity: 0, y: 16 }} animate={reduce ? undefined : { opacity: 1, y: 0 }} transition={{ duration: motionDuration.editorial, delay: 0.2, ease: easeSmooth }}>
          <p className="text-body">A glimpse into the sounds, ideas and creative moments that define the work. Explore selected pieces from the artist&apos;s musical journey.</p>
          <span className="text-label">Music · Expression · Creativity</span>
        </motion.div>
      </div>
    </section>
  );
}
