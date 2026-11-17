"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { performances } from "../data/performanceData";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PerformanceShowcase() {
  const [activeId, setActiveId] = useState(performances[0].id);
  const reduce = useReducedMotion();

  const activeIndex = performances.findIndex(
    (performance) => performance.id === activeId,
  );

  const activePerformance = performances[activeIndex];

  return (
    <section className="overflow-hidden bg-[#111111] px-6 py-24 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#D65A5F]">
            BEHIND THE MUSIC
          </span>

          <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl md:text-6xl">
            Moments on stage<span className="text-[#B3131B]">.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-white/55">
            Every performance tells a story. Explore some of the moments, places
            and experiences behind the music.
          </p>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Stacked performance cards */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="relative aspect-[4/3] w-full">
              {performances.map((performance, index) => {
                const depth =
                  (index - activeIndex + performances.length) %
                  performances.length;

                const isActive = depth === 0;

                return (
                  <motion.button
                    key={performance.id}
                    type="button"
                    aria-label={`Show ${performance.title}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveId(performance.id)}
                    className="absolute inset-0 overflow-hidden rounded-xl border border-white/10 text-left shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B3131B]"
                    style={{
                      background: performance.background,
                      zIndex: performances.length - depth,
                      transformOrigin: "center center",
                    }}
                    initial={false}
                    animate={{
                      x: reduce ? 0 : depth * 24,
                      y: reduce ? 0 : depth * 13,
                      rotate: reduce ? 0 : depth * 2.5,
                      scale: reduce ? 1 : 1 - depth * 0.055,
                      opacity: 1 - depth * 0.16,
                    }}
                    transition={{
                      duration: 0.65,
                      ease,
                    }}>
                    <span className="absolute left-7 top-7 text-sm font-semibold tracking-widest text-white/65">
                      {String(performance.id).padStart(2, "0")}
                    </span>

                    {/* Image placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-full w-full flex-col items-center justify-center bg-black/10">
                        <span className="text-[10px] tracking-[0.3em] text-white/55">
                          PERFORMANCE IMAGE
                        </span>

                        <span className="mt-5 font-display text-3xl font-bold text-white/80 sm:text-4xl">
                          {performance.category}
                        </span>

                        <span className="mt-3 text-xs tracking-widest text-white/50">
                          IMAGE PLACEHOLDER
                        </span>
                      </div>
                    </div>

                    <span className="absolute bottom-7 right-7 rounded-full border border-white/40 px-4 py-2 text-[10px] tracking-widest text-white">
                      {isActive ? "NOW VIEWING" : "VIEW PERFORMANCE"}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-10 flex items-center justify-between">
              <span className="text-xs tracking-[0.2em] text-white/45">
                SELECT A PERFORMANCE
              </span>

              <div className="flex gap-2">
                {performances.map((performance, index) => (
                  <button
                    key={performance.id}
                    type="button"
                    onClick={() => setActiveId(performance.id)}
                    aria-label={`Select performance ${index + 1}`}
                    aria-pressed={activeId === performance.id}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeId === performance.id
                        ? "w-8 bg-[#B3131B]"
                        : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Matching performance details */}
          <div className="min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePerformance.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}>
                <span className="text-xs font-semibold tracking-[0.2em] text-[#D65A5F]">
                  {activePerformance.category}
                </span>

                <h3 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
                  {activePerformance.title}
                </h3>

                <p className="mt-6 max-w-lg leading-8 text-white/55">
                  {activePerformance.description}
                </p>

                <div className="mt-10 flex flex-wrap gap-12 border-t border-white/15 pt-7">
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-white/40">
                      VENUE
                    </span>
                    <span className="mt-2 block text-sm text-white/85">
                      {activePerformance.venue}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px] tracking-[0.2em] text-white/40">
                      YEAR
                    </span>
                    <span className="mt-2 block text-sm text-white/85">
                      {activePerformance.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
