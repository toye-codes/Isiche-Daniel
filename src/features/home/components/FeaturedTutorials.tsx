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
    <section
      className="relative isolate overflow-hidden bg-[#FFFFFF]/80 py-12 text-[#111111] sm:py-16 lg:py-20"
      aria-labelledby="featured-tutorials-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          className="mb-8 flex flex-col gap-6 border-b border-[#E5E2DD] pb-8 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:pb-10"
          variants={staggerContainer(0.1, 0)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}>
          <motion.div variants={fadeUp}>
            <SectionIntro
              id="featured-tutorials-title"
              eyebrow={content.eyebrow}
              heading={content.heading}
              description={content.description}
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            whileHover={reduce ? undefined : { x: 3 }}
            className="hidden sm:block">
            <Link
              className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] transition-colors hover:text-[#B66A3C]"
              href="/tutorials">
              Explore All Tutorials
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col"
          variants={staggerContainer(0.12, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}>
          {featuredTutorials.map((tutorial) => (
            <motion.div
              key={tutorial.id}
              variants={fadeUp}
              className="border-b border-[#E5E2DD] py-4 sm:py-5 lg:py-6">
              <TutorialCard tutorial={tutorial} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 flex justify-center sm:hidden"
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}>
          <motion.span
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className="inline-flex">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[#111111] px-5 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#B66A3C] hover:text-[#B66A3C]"
              href="/tutorials">
              {content.cta}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.span>
        </motion.div>
      </div>

      {/* Subtle Coming Soon Watermark */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
        <span className="-rotate-[25deg] whitespace-nowrap text-4xl font-bold uppercase tracking-[0.25em] text-[#B66A3C]/15 sm:text-6xl lg:text-7xl">
          Coming Soon
        </span>
      </div>
    </section>
  );
}
