"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { homeCopy } from "../data/homeCopy";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function ClosingCTA() {
  const content = homeCopy.closing;
  const reduce = useReducedMotion();

  return (
    <section className="closing-cta" aria-labelledby="closing-cta-title">
      <motion.div
        className="site-container closing-cta__inner"
        variants={staggerContainer(0.12, 0.05)}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={fadeUp}>
          <p className="eyebrow">THE NEXT IDEA IS YOURS</p>
          <h2 id="closing-cta-title" className="text-section-heading">{content.heading}</h2>
          <p className="text-body">{content.description}</p>
        </motion.div>
        <motion.div variants={fadeUp}>
          <motion.span whileHover={reduce ? undefined : { y: -2, scale: 1.01 }} whileTap={reduce ? undefined : { scale: 0.98 }} style={{ display: "inline-flex" }}>
            <Link className="button button-primary" href="/loopstore">
              {content.cta} <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
