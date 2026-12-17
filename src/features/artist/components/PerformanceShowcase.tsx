"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { performances } from "../data/performanceData";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

import folo_dangbana_riddim from "@/images/show/fola_dangbana_riddim.png";
import harmony_session from "@/images/show/harmony_session.png";
import joeboy_live_at_muson_center from "@/images/show/joeboy_live_at_muson_center.png";

const performanceImages = [
  folo_dangbana_riddim,
  harmony_session,
  joeboy_live_at_muson_center,
];

export default function PerformanceShowcase() {
  const [activeId, setActiveId] = useState(performances[0].id);
  const [isMobile, setIsMobile] = useState(false);

  const reduce = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");

    const updateViewport = () => setIsMobile(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const activeIndex = performances.findIndex(
    (performance) => performance.id === activeId,
  );

  const activePerformance = performances[activeIndex];

  const stackX = isMobile ? 12 : 24;
  const stackY = isMobile ? 8 : 13;

  return (
    <section
      className="overflow-hidden bg-white py-10 text-black"
      aria-labelledby="performance-title">
      <div className="site-container">
        {/* Section heading */}
        <div className="mb-[clamp(2.5rem,6vw,4rem)]">
          <span className="eyebrow text-black/65">BEHIND THE MUSIC</span>

          <h2 id="performance-title" className="text-section-heading m-0 mt-4">
            Moments on stage<span className="text-accent">.</span>
          </h2>

          <p className="text-body m-0 mt-5 max-w-[40rem] text-black/65">
            Performance imagery and event details will appear here when approved
            material is available.
          </p>
        </div>

        {/* Performance showcase */}
        <div className="grid grid-cols-1 items-center gap-10 min-[761px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] min-[761px]:gap-6 min-[901px]:gap-[clamp(3rem,7vw,6rem)]">
          {/* Stacked image cards */}
          <div className="min-w-0">
            <div className="relative mx-auto aspect-[4/3] w-[min(100%,35rem)]">
              {performances.map((performance, index) => {
                const depth =
                  (index - activeIndex + performances.length) %
                  performances.length;

                const isActive = depth === 0;
                const image = performanceImages[index];

                return (
                  <motion.button
                    key={performance.id}
                    type="button"
                    aria-label={`Show ${performance.title}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveId(performance.id)}
                    className={`absolute inset-0 overflow-hidden border border-black/10 bg-black text-left shadow-xl ${
                      index === performances.length - 1
                        ? "rounded-lg"
                        : "rounded-none"
                    }`}
                    style={{
                      zIndex: performances.length - depth,
                      transformOrigin: "center center",
                    }}
                    initial={false}
                    animate={{
                      x: reduce ? 0 : depth * stackX,
                      y: reduce ? 0 : depth * stackY,
                      rotate: 0,
                      scale: 1,
                      opacity: 1 - depth * 0.16,
                    }}
                    transition={{
                      duration: motionDuration.editorial,
                      ease: easeSmooth,
                    }}>
                    <Image
                      src={image}
                      alt={performance.title}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                      className="object-cover"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />

                    {/* Performance number */}
                    <span className="absolute left-7 top-7 text-sm font-semibold tracking-widest text-white/85">
                      {String(performance.id).padStart(2, "0")}
                    </span>

                    {/* Performance category and title */}
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-center px-5 pb-20 text-center text-white">
                      <span className="text-[10px] tracking-[0.3em] text-white/75">
                        {performance.category}
                      </span>

                      <span className="mt-5 max-w-[90%] font-display text-2xl font-bold uppercase sm:text-4xl">
                        {performance.title}
                      </span>
                    </div>

                    {/* Active card indicator */}
                    <span className="absolute bottom-7 right-7 rounded-full border border-white/70 px-4 py-2 text-[10px] tracking-widest text-white">
                      {isActive ? "NOW VIEWING" : "VIEW PERFORMANCE"}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Performance selectors */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 min-[361px]:flex-row min-[361px]:items-center">
              <span className="text-label text-black/65">
                SELECT A PERFORMANCE
              </span>

              <div className="flex gap-2">
                {performances.map((performance, index) => {
                  const active = activeId === performance.id;

                  return (
                    <button
                      key={performance.id}
                      type="button"
                      onClick={() => setActiveId(performance.id)}
                      aria-label={`Select performance ${index + 1}`}
                      aria-pressed={active}
                      className="grid h-11 w-11 place-items-center rounded-full border-0 bg-transparent p-0">
                      <span
                        className={`block h-[0.625rem] rounded-full transition-[width,background-color] duration-[450ms] [transition-timing-function:cubic-bezier(0.2,0,0,1)] ${
                          active
                            ? "w-[1.875rem] bg-black"
                            : "w-[0.625rem] bg-black/30"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active performance details */}
          <div className="min-h-0 min-[761px]:min-h-[16rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePerformance.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{
                  duration: motionDuration.standard,
                  ease: easeSmooth,
                }}>
                <span className="eyebrow text-black/65">
                  {activePerformance.category}
                </span>

                <h3 className="text-page-heading m-0 mt-5">
                  {activePerformance.title}
                </h3>

                <p className="text-body m-0 mt-5 max-w-[38rem] text-black/65">
                  {activePerformance.description}
                </p>

                {/* Performance details */}
                <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-black/15 pt-5">
                  <div className="grid gap-2">
                    <span className="text-label text-black/60">VENUE</span>
                    <span className="text-small">
                      {activePerformance.venue}
                    </span>
                  </div>

                  <div className="grid gap-2">
                    <span className="text-label text-black/60">DATE</span>
                    <span className="text-small">{activePerformance.date}</span>
                  </div>
                </div>

                {/* External performance link */}
                {activePerformance.link && (
                  <a
                    href={activePerformance.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-black transition-colors duration-200 hover:text-accent">
                    Watch performance
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
