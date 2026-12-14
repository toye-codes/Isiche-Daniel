"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import dark_theme_background from "@/images/profile/dark_themed_background.jpeg";
import isiche_daniel_dark_background_guitar from "@/images/profile/isiche_daniel_dark_background_guitar.jpeg";
import isiche_daniel_white_background from "@/images/profile/isiche_daniel_white_background.jpeg";
// import heroImage1 from "@/images/hero_image_1.png";
// import heroImage2 from "@/images/hero_image_2.png";
// import heroImage3 from "@/images/hero_image_3.png";
// import heroImage4 from "@/images/hero_image_4.png";

import { easeSmooth, motionDuration } from "@/components/motion/reveal";

const instrumentStudies = [dark_theme_background, isiche_daniel_dark_background_guitar, isiche_daniel_white_background];

type HeroSectionProps = {
  artistName: string;
  instagramUrl?: string;
};

export default function HeroSection({
  artistName,
  instagramUrl,
}: HeroSectionProps) {
  const reduce = useReducedMotion();

  const [activeStudy, setActiveStudy] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reduce || isPaused || activeStudy === instrumentStudies.length - 1) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveStudy((current) => current + 1);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [activeStudy, isPaused, reduce]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAFAF8]">
      {/* MOBILE AND TABLET: FULL-BACKGROUND CINEMATIC IMAGE */}
      <div className="absolute inset-0 lg:hidden">
        {instrumentStudies.map((image, index) => (
          <motion.div
            key={image.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: index === activeStudy ? 1 : 0 }}
            transition={{
              duration: reduce ? 0 : 0.85,
              ease: easeSmooth,
            }}
            aria-hidden="true">
            <Image
              src={image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        ))}

        {/* Cinematic dark overlay */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
      </div>

      {/* MAIN HERO */}
      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 py-28 sm:px-8 sm:py-32 lg:min-h-screen lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-12">
        {/* LEFT: INTRODUCTION */}
        <div className="relative z-10 flex flex-col items-start">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              delay: 0.08,
              ease: easeSmooth,
            }}
            className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#B66A3C]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#77736F] lg:text-xs">
              Guitarist / Musician / Artist
            </p>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{
              duration: motionDuration.image,
              delay: 0.12,
              ease: easeSmooth,
            }}
            className="max-w-xl font-[var(--font-barlow-condensed)] text-6xl font-semibold uppercase leading-[0.88] tracking-[-0.045em] text-white sm:text-7xl md:text-8xl lg:text-[104px] lg:text-[#111111]">
            {artistName}
            <span className="text-[#B66A3C]">.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              delay: 0.25,
              ease: easeSmooth,
            }}
            className="mt-7 text-xl font-medium tracking-tight text-white sm:text-2xl lg:text-[#111111]">
            Guitar, sound <span className="text-[#B66A3C]">&</span> expression.
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              delay: 0.32,
              ease: easeSmooth,
            }}
            className="mt-4 max-w-md text-sm leading-7 text-white/75 sm:text-base lg:text-[#77736F]">
            Music, lessons and guitar sounds from {artistName}.
          </motion.p>

          {/* CALL TO ACTIONS */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.editorial,
              delay: 0.4,
              ease: easeSmooth,
            }}
            className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/loopstore"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#B66A3C] px-6 text-sm font-medium text-white transition-colors hover:bg-[#96502D]">
              Explore the loops
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/artist-corner"
              className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-6 text-sm font-medium text-white transition-colors hover:border-[#B66A3C] hover:text-[#B66A3C] lg:border-[#D6D2CC] lg:text-[#111111]">
              Meet the artist
            </Link>
          </motion.div>

          <div className="mt-12 hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A19B94] lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B66A3C]" />
            Music is an expression.
          </div>
        </div>

        {/* RIGHT: DESKTOP IMAGE COMPOSITION */}
        <div
          className="relative mx-auto hidden w-full max-w-[450px] lg:block"
          role="group"
          aria-label="Illustrative guitar artwork">
          <div className="relative aspect-[1/1.02] w-full">
            {/* DESKTOP IMAGE 1: BACKGROUND IMAGE CARD */}
            <div className="absolute right-0 top-0 h-[62%] w-[47%] overflow-hidden rounded-3xl border border-white bg-[#F2F1EE] shadow-lg">
              <Image
                src={instrumentStudies[1]}
                alt=""
                fill
                sizes="250px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>

            {/* DESKTOP IMAGE 2: MAIN IMAGE SEQUENCE */}
            <div className="absolute bottom-[5%] left-0 h-[82%] w-[72%] overflow-hidden rounded-3xl border-[8px] border-white bg-[#111111] shadow-2xl">
              {instrumentStudies.map((image, index) => (
                <motion.div
                  key={image.src}
                  className="absolute inset-0"
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    opacity: index === activeStudy ? 1 : 0,
                  }}
                  transition={{
                    duration: reduce ? 0 : 0.85,
                    ease: easeSmooth,
                  }}>
                  <Image
                    src={image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="420px"
                    className="object-cover"
                  />
                </motion.div>
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <span className="absolute bottom-7 left-7 text-[9px] font-medium uppercase tracking-[0.2em] text-white/80">
                Guitar studies
              </span>
            </div>

            {/* COPPER DECORATIVE DETAIL */}
            <div className="absolute bottom-[2%] right-[4%] h-16 w-16 rounded-full border border-[#B66A3C]/50" />

            <div className="absolute right-0 top-[68%] flex flex-col items-end gap-1">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B66A3C]">
                Sound
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#77736F]">
                & expression
              </span>
            </div>
          </div>

          {/* DESKTOP IMAGE SEQUENCE CONTROLS */}
          <div className="mt-3 flex items-center justify-between border-t border-[#E5E2DD] pt-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A19B94]">
              Illustrative guitar artwork
            </span>

            <div className="flex items-center gap-5">
              <span className="text-xs font-medium tabular-nums text-[#111111]">
                {String(activeStudy + 1).padStart(2, "0")}
                <span className="mx-1 text-[#B66A3C]">/</span>
                04
              </span>

              <button
                type="button"
                onClick={() => setIsPaused((paused) => !paused)}
                disabled={
                  Boolean(reduce) ||
                  activeStudy === instrumentStudies.length - 1
                }
                aria-label={
                  isPaused ? "Resume image sequence" : "Pause image sequence"
                }
                aria-pressed={isPaused}
                className="flex items-center gap-2 text-xs font-medium text-[#77736F] transition-colors hover:text-[#B66A3C] disabled:cursor-not-allowed disabled:opacity-40">
                {isPaused ? (
                  <Play size={14} fill="currentColor" />
                ) : (
                  <Pause size={14} fill="currentColor" />
                )}

                <span>
                  {activeStudy === instrumentStudies.length - 1
                    ? "Complete"
                    : isPaused
                      ? "Resume"
                      : "Pause"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE AND TABLET: IMAGE SEQUENCE CONTROLS */}
      <div className="absolute bottom-20 right-5 z-20 flex items-center gap-4 text-white lg:hidden sm:right-8">
        <span className="text-xs font-medium tabular-nums">
          {String(activeStudy + 1).padStart(2, "0")}
          <span className="mx-1 text-[#B66A3C]">/</span>
          04
        </span>

        <button
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          disabled={
            Boolean(reduce) || activeStudy === instrumentStudies.length - 1
          }
          aria-label={
            isPaused ? "Resume image sequence" : "Pause image sequence"
          }
          aria-pressed={isPaused}
          className="flex items-center gap-2 text-xs font-medium text-white/80 transition-colors hover:text-[#B66A3C] disabled:cursor-not-allowed disabled:opacity-40">
          {isPaused ? (
            <Play size={14} fill="currentColor" />
          ) : (
            <Pause size={14} fill="currentColor" />
          )}
          <span>
            {activeStudy === instrumentStudies.length - 1
              ? "Complete"
              : isPaused
                ? "Resume"
                : "Pause"}
          </span>
        </button>
      </div>

      {/* BOTTOM ARTIST STRIP */}
      <footer className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-[#E5E2DD] px-5 py-5 sm:px-8 lg:px-12">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white sm:text-xs lg:text-[#111111]">
          {artistName}
          <span className="ml-2 text-[#B66A3C]">—</span>
          <span className="ml-2 font-normal text-white/70 lg:text-[#77736F]">
            Guitar / Music / Art
          </span>
        </p>

        {instagramUrl && (
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-[#B66A3C] sm:text-xs lg:text-[#77736F]">
            Instagram
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        )}
      </footer>
    </section>
  );
}
