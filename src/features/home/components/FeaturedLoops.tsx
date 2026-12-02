"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { LoopCard } from "@/features/loops/components/LoopCard";
import type { LoopProduct } from "@/features/loops/types/loop";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function FeaturedLoops({ products }: { products: LoopProduct[] }) {
  const content = homeCopy.loops;
  const reduce = useReducedMotion();

  return (
    <section className="featured-section featured-loops" aria-labelledby="featured-loops-title">
      <div className="site-container">
        <motion.div
          className="featured-section__heading"
          variants={staggerContainer(0.1, 0)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeUp}>
            <SectionIntro id="featured-loops-title" eyebrow={content.eyebrow} heading={content.heading} description={content.description} />
          </motion.div>
          <motion.div variants={fadeUp} whileHover={reduce ? undefined : { x: 3 }}>
            <Link className="text-link featured-section__text-link" href="/loopstore">
              Explore All Loops <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.div>
        </motion.div>
        <motion.div
          className="loop-grid featured-loops__grid"
          variants={staggerContainer(0.12, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
        >
          {products.map((product) => (
            <motion.div key={product.id} className="featured-loops__item" variants={fadeUp}>
              <LoopCard product={product} />
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          className="featured-section__mobile-cta"
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span whileHover={reduce ? undefined : { y: -2 }} whileTap={reduce ? undefined : { scale: 0.98 }} style={{ display: "inline-flex" }}>
            <Link className="button button-secondary" href="/loopstore">{content.cta} <ArrowRight aria-hidden="true" size={16} /></Link>
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
