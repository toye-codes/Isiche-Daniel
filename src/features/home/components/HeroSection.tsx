"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import heroImage from "../../../images/hero_image_4.png";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="home-hero">
      <div className="home-hero__panel" aria-hidden="true" />

      <div className="home-hero__content">
        <div className="home-hero__copy">
          <motion.p
            className="eyebrow home-hero__eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: motionDuration.editorial, delay: 0.08, ease: easeSmooth }}
          >
            Guitarist · Musician · Artist
          </motion.p>
          <motion.h1
            className="text-display home-hero__title"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: motionDuration.image, delay: 0.12, ease: easeSmooth }}
          >
            The sound.<br />The soul.<br />The strings.
          </motion.h1>
          <motion.p
            className="text-body home-hero__description"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: motionDuration.editorial, delay: 0.24, ease: easeSmooth }}
          >
            Creating music, exploring sounds, and bringing ideas to life through the guitar.
          </motion.p>
          <motion.div
            className="home-hero__actions"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: motionDuration.editorial, delay: 0.32, ease: easeSmooth }}
          >
            <Link href="/artist-corner" className="button button-primary">Explore my work</Link>
            <Link href="/hire-me" className="button button-secondary home-hero__secondary">Hire me</Link>
          </motion.div>
        </div>
        <span className="home-hero__index" aria-hidden="true">01 / THE ARTIST</span>
      </div>

      <motion.div
        className="home-hero__guitar"
        initial={reduce ? false : { opacity: 0, x: 24, scale: 0.99 }}
        animate={reduce ? undefined : { opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: motionDuration.image, delay: 0.16, ease: easeSmooth }}
      >
        <Image
          src={heroImage}
          alt="Guitar"
          fill
          priority
          sizes="(max-width: 760px) 100vw, (max-width: 1024px) 66vw, 62vw"
          className="home-hero__guitar-image"
        />
      </motion.div>
    </section>
  );
}
