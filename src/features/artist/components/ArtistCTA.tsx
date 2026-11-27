"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function ArtistCTA() {
  const reduce = useReducedMotion();

  return (
    <section className="artist-cta" data-theme="dark">
      <motion.div className="site-container artist-cta__inner" initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.72 }}>
        <div>
          <p className="eyebrow artist-cta__eyebrow">Let&apos;s create something</p>
          <h2 className="text-section-heading">Have a project in mind?</h2>
          <p className="text-body">Interested in working together, booking a performance or starting a creative collaboration? Let&apos;s talk.</p>
        </div>
        <Link href="/hire-me" className="button button-inverted">Get in touch <ArrowUpRight aria-hidden="true" size={16} /></Link>
      </motion.div>
    </section>
  );
}
