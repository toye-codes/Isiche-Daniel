"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export function ContactCTA() {
  const reduce = useReducedMotion();
  return (
    <section className="contact-cta" data-theme="dark">
      <motion.div className="site-container contact-cta__inner" initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: motionDuration.editorial, ease: easeSmooth }}>
        <div><p className="eyebrow contact-cta__eyebrow">The next step</p><h2 className="text-section-heading">Good things start with a conversation.</h2></div>
        <Link href="#enquiry" className="button button-inverted">Share your idea <ArrowUpRight aria-hidden="true" size={16} /></Link>
      </motion.div>
    </section>
  );
}
