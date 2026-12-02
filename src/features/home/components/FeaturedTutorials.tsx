"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { featuredTutorials, TutorialCard } from "@/features/tutorials";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function FeaturedTutorials() {
  const content = homeCopy.tutorials;
  const reduce = useReducedMotion();

  return (
    <section className="featured-section featured-tutorials" aria-labelledby="featured-tutorials-title">
      <div className="site-container">
        <motion.div
          className="featured-section__heading"
          variants={staggerContainer(0.1, 0)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeUp}>
            <SectionIntro id="featured-tutorials-title" eyebrow={content.eyebrow} heading={content.heading} description={content.description} />
          </motion.div>
          <motion.div variants={fadeUp} whileHover={reduce ? undefined : { x: 3 }}>
            <Link className="text-link featured-section__text-link" href="/tutorials">
              Explore All Tutorials <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.div>
        </motion.div>
        <motion.div
          className="tutorial-grid featured-tutorials__grid"
          variants={staggerContainer(0.12, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
        >
          {featuredTutorials.map((tutorial) => (
            <motion.div key={tutorial.id} variants={fadeUp}>
              <TutorialCard tutorial={tutorial} />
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
            <Link className="button button-secondary" href="/tutorials">{content.cta} <ArrowRight aria-hidden="true" size={16} /></Link>
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
