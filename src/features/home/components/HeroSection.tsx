"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import hero_image_4 from "../../../images/hero_image_4.png";

const smoothEase = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[75vh] w-full flex-col overflow-hidden bg-[#ffffff] md:min-h-[85vh] md:flex-row">
      {/* Mobile guitar background */}
      <div className="absolute inset-0 -z-10 md:hidden">
        <Image
          src={hero_image_4}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 blur-[3px]"
        />
        <div className="absolute inset-0 bg-[#111111]/75" />
      </div>

      {/* Right black panel */}
      <div className="absolute right-0 top-0 hidden h-full w-[25%] bg-red-900 md:block" />

      {/* Left content */}
      <div className="relative z-10 flex min-h-[75vh] w-full items-center px-6 py-24 sm:px-10 md:min-h-[85vh] md:w-[80%] md:py-20 md:pl-12 md:pr-[20%] lg:pl-20 xl:pl-28">
        <div className="w-full max-w-[560px]">
          <motion.span
            className="eyebrow text-[#b66a3c]"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: smoothEase,
            }}>
            GUITARIST · MUSICIAN · ARTIST
          </motion.span>

          <motion.h1
            className="text-display my-6 text-[#111111] max-md:text-white"
            initial={reduce ? false : { opacity: 0, x: -32 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.2,
              ease: smoothEase,
            }}>
            The sound.
            <br />
            The soul.
            <br />
            The strings.
          </motion.h1>

          <motion.p
            className="text-body max-w-[420px] leading-relaxed text-[#77736f] max-md:text-white/80"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.38,
              ease: smoothEase,
            }}>
            Creating music, exploring sounds, and bringing ideas to life through
            the guitar.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.52,
              ease: smoothEase,
            }}>
            <motion.a
              href="/artist-corner"
              className="button button-primary"
              whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}>
              Explore my work
            </motion.a>

            <motion.a
              href="/hire-me"
              className="button button-secondary max-md:border-white max-md:text-white"
              whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}>
              Hire me
            </motion.a>
          </motion.div>
        </div>

        <motion.span
          className="absolute bottom-8 left-6 text-[11px] tracking-[0.16em] text-[#77736f] max-md:text-white/60 sm:left-10 md:left-12 lg:left-20 xl:left-28"
          initial={reduce ? false : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.7,
            ease: smoothEase,
          }}>
          01 / THE ARTIST
        </motion.span>
      </div>

      {/* Guitar - fills hero height and overlaps both sections */}
      <motion.div
        className="absolute inset-y-0 right-0 z-20 hidden w-[100%] h-[100%] md:block"
        initial={reduce ? false : { opacity: 0, x: 48, scale: 0.985 }}
        animate={reduce ? undefined : { opacity: 1, x: 0, scale: 1 }}
        transition={{
          duration: 0.9,
          delay: 0.25,
          ease: smoothEase,
        }}>
        <Image
          src={hero_image_4}
          alt="Guitar"
          fill
          priority
          sizes="(max-width: 1024px) 68vw, 68vw"
          className="object-contain object-right"
        />
      </motion.div>

      {/* Mobile content indicator */}
      <span className="absolute bottom-8 left-6 text-[11px] tracking-[0.16em] text-white/60 md:hidden">
        01 / THE ARTIST
      </span>
    </section>
  );
}
