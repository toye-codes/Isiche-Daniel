"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { homeCopy } from "../data/homeCopy";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function HireMeCTA() {
  const content = homeCopy.hire;
  const reduce = useReducedMotion();

  return (
    <section className="hire-cta" data-theme="dark" aria-labelledby="hire-cta-title">
      <motion.div
        className="site-container hire-cta__inner"
        variants={staggerContainer(0.12, 0.05)}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div className="hire-cta__copy" variants={fadeUp}>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="hire-cta-title" className="text-section-heading">{content.heading}</h2>
          <p className="text-body">{content.description}</p>
        </motion.div>
        <motion.div variants={fadeUp}>
          <motion.span whileHover={reduce ? undefined : { y: -2, scale: 1.01 }} whileTap={reduce ? undefined : { scale: 0.98 }} style={{ display: "inline-flex" }}>
            <Link className="button button-primary" href="/hire-me">
              {content.cta} <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.span>
        </motion.div>
        <motion.span className="hire-cta__index" aria-hidden="true" variants={fadeUp}>LET&apos;S TALK / 07</motion.span>
      </motion.div>
    </section>
  );
}
