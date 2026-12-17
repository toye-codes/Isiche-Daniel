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
    <section
      className="bg-white py-12 text-[#111111] sm:py-16 lg:py-20"
      aria-labelledby="featured-loops-title">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
          variants={staggerContainer(0.1, 0)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}>
          <motion.div variants={fadeUp}>
            <SectionIntro
              id="featured-loops-title"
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
              href="/loopstore">
              Explore All Loops
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 items-start gap-8 md:grid-cols-3 md:gap-6 lg:gap-8"
          variants={staggerContainer(0.12, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={fadeUp}
              className={index === 0 ? "md:row-span-2" : ""}>
              <LoopCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex justify-center sm:hidden"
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
              href="/loopstore">
              {content.cta}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
