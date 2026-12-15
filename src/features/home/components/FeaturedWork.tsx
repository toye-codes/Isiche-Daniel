"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { featuredWork } from "../data/featuredWork";
import { homeCopy } from "../data/homeCopy";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function FeaturedWork() {
  const content = homeCopy.work;
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden bg-[#111111] py-10 sm:py-14 lg:py-16"
      aria-labelledby="featured-work-title">
      {/* Background details */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-75 w-75 rounded-full border border-white/30 sm:h-100 sm:w-100 lg:h-125 lg:w-125" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-70 w-70 rounded-full bg-white/10 blur-[100px] sm:h-87.5 sm:w-87.5 lg:h-105 lg:w-105" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Introduction */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-10 max-w-lg sm:mb-14 lg:mb-20">
          <div className="mb-4 flex items-center gap-3 sm:mb-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B66A3C] sm:text-base lg:text-xl lg:tracking-[0.25em]">
              {content.eyebrow}
            </p>
          </div>

          <h2
            id="featured-work-title"
            className="mb-4 font-['Barlow_Condensed'] text-4xl font-bold leading-[0.95] tracking-tight text-[#FAFAF8] sm:mb-5 sm:text-5xl lg:text-6xl">
            {content.heading}
          </h2>

          <p className="max-w-sm text-xs leading-6 text-[#B8B3AD] sm:text-sm sm:leading-7">
            {content.description}
          </p>
        </motion.div>

        {/* Featured work */}
        <motion.div
          variants={staggerContainer(0.15, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 items-start gap-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-0">
          {featuredWork.map((item, index) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              whileHover={reduce ? undefined : { y: -5 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={[
                "w-full",
                index === 1 ? "lg:mt-12" : "",
                index === 2 ? "lg:mt-24" : "",
              ].join(" ")}>
              {/* Project number */}
              <div className="mb-3 flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-[0.15em] text-[#B66A3C]">
                  0{index + 1}
                </span>
                <span className="h-px w-8 bg-[#B66A3C]/40" />
              </div>

              {/* Image frame and shadow */}
              <motion.div
                whileHover={reduce ? undefined : { y: -8, scale: 1.015 }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-sm border border-white/15 bg-[#1C1917] shadow-[0_15px_25px_rgba(0,0,0,0.7),0_30px_60px_rgba(182,106,60,0.16)] transition-shadow duration-500 hover:shadow-[0_25px_35px_rgba(0,0,0,0.8),0_35px_70px_rgba(182,106,60,0.28)]">
                <div className="h-42.5 overflow-hidden rounded-sm sm:h-47.5 lg:h-50">
                  <motion.div
                    className="h-full"
                    whileHover={reduce ? undefined : { scale: 1.06 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={480}
                      height={600}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 30vw"
                      className="block h-full w-full object-cover"
                    />
                  </motion.div>
                </div>
              </motion.div>

              {/* Project title */}
              <div className="mt-4 sm:mt-5">
                <h3 className="font-['Barlow_Condensed'] text-xl font-bold leading-tight text-[#FAFAF8] transition-colors duration-300 hover:text-[#B66A3C] sm:text-2xl lg:text-3xl">
                  {item.title}
                </h3>

                <div className="mt-3 h-px w-10 bg-[#B66A3C]/60" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
