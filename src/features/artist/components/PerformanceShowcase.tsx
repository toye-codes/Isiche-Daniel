"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { performances } from "../data/performanceData";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export default function PerformanceShowcase() {
  const [activeId, setActiveId] = useState(performances[0].id);
  const reduce = useReducedMotion();

  const activeIndex = performances.findIndex(
    (performance) => performance.id === activeId,
  );

  const activePerformance = performances[activeIndex];

  return (
    <section className="performance-showcase" data-theme="dark">
      <div className="site-container">
        <div className="mb-16">
          <span className="eyebrow performance-showcase__eyebrow">
            BEHIND THE MUSIC
          </span>

          <h2 className="text-section-heading">
            Moments on stage<span>.</span>
          </h2>

          <p className="text-body performance-showcase__intro">
            Every performance tells a story. Explore some of the moments, places
            and experiences behind the music.
          </p>
        </div>

        <div className="performance-showcase__grid">
          {/* Stacked performance cards */}
          <div className="performance-showcase__stack">
            <div className="performance-showcase__cards">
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
                    className={`performance-showcase__card performance-showcase__card--${performance.tone}`}
                    style={{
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
                      duration: motionDuration.editorial,
                      ease: easeSmooth,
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

            <div className="performance-showcase__controls">
              <span className="text-label performance-showcase__control-label">
                SELECT A PERFORMANCE
              </span>

              <div className="performance-showcase__dots">
                {performances.map((performance, index) => (
                  <button
                    key={performance.id}
                    type="button"
                    onClick={() => setActiveId(performance.id)}
                    aria-label={`Select performance ${index + 1}`}
                    aria-pressed={activeId === performance.id}
                    className={`performance-showcase__dot ${
                      activeId === performance.id
                        ? "is-active"
                        : ""
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Matching performance details */}
          <div className="performance-showcase__details">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePerformance.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: motionDuration.standard, ease: easeSmooth }}>
                <span className="eyebrow performance-showcase__eyebrow">
                  {activePerformance.category}
                </span>

                <h3 className="text-page-heading performance-showcase__title">
                  {activePerformance.title}
                </h3>

                <p className="text-body performance-showcase__description">
                  {activePerformance.description}
                </p>

                <div className="performance-showcase__meta">
                  <div>
                    <span className="text-label performance-showcase__meta-label">
                      VENUE
                    </span>
                    <span className="text-small">
                      {activePerformance.venue}
                    </span>
                  </div>

                  <div>
                    <span className="text-label performance-showcase__meta-label">
                      YEAR
                    </span>
                    <span className="text-small">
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
