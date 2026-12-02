"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import guitarImage from "@/images/hero_image_1.png";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export function HireHero() {
  const reduce = useReducedMotion();
  return (
    <section className="hire-hero" data-theme="dark">
      <div className="site-container hire-hero__grid">
        <motion.div className="hire-hero__copy" initial={reduce ? false : { opacity: 0, y: 18 }} animate={reduce ? undefined : { opacity: 1, y: 0 }} transition={{ duration: motionDuration.editorial, ease: easeSmooth }}>
          <p className="eyebrow hire-hero__eyebrow"><span aria-hidden="true" /> Let&apos;s work together</p>
          <h1 className="text-display hire-hero__title">Let&apos;s make<br /><span>something</span><br />happen.</h1>
          <p className="text-body hire-hero__description">Whether it&apos;s a live performance, a studio session or a creative collaboration, let&apos;s talk about what we can create together.</p>
          <div className="hire-hero__actions">
            <Link href="#enquiry" className="button button-primary">Tell me about your project <ArrowDown aria-hidden="true" size={16} /></Link>
            <span className="text-small hire-hero__availability">Availability discussed per project</span>
          </div>
        </motion.div>
        <motion.div className="hire-hero__visual" initial={reduce ? false : { opacity: 0, scale: 0.98 }} animate={reduce ? undefined : { opacity: 1, scale: 1 }} transition={{ duration: motionDuration.image, delay: 0.08, ease: easeSmooth }}>
          <Image src={guitarImage} alt="Black electric guitar" fill priority sizes="(max-width: 760px) 90vw, (max-width: 1024px) 44vw, 38vw" className="hire-hero__image" />
          <span className="hire-hero__caption">Illustrative guitar image · artist photography pending</span>
        </motion.div>
      </div>
    </section>
  );
}
