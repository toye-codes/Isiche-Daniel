"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import guitar_set_up from "@/images/profile/guitar_set_up.jpeg";

import { createArtistProfile } from "@/features/artist";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";
import {
  fadeUp,
  imageReveal,
  slideInRight,
  staggerContainer,
} from "@/components/motion/reveal";

export function ArtistIntroduction({ artistName }: { artistName: string }) {
  const content = homeCopy.introduction;
  const artistProfile = createArtistProfile(artistName);
  const reduce = useReducedMotion();

  return (
    <section
      className="overflow-hidden bg-[#FAFAF8] px-5 py-6 sm:px-8 sm:py-24 lg:px-12 lg:py-6"
      aria-labelledby="artist-introduction-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-10 lg:gap-20">
        {/* ARTIST IMAGE */}
        <motion.figure
          className="relative h-87.5 w-full overflow-hidden bg-[#F2F1EE] sm:h-112.5 lg:h-112.5 rounded-2xl"
          variants={imageReveal}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.25 }}>
          <Image
            src={guitar_set_up}
            alt="Black electric guitar used as a temporary artist visual"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center rounded-l-2xl rounded-tr-2xl rounded-br-full transition-transform duration-700 hover:scale-[1.03]"
          />

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
        </motion.figure>

        {/* INTRODUCTION COPY */}
        <motion.div
          className="flex flex-col items-start"
          variants={staggerContainer(0.12, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.25 }}>
          <motion.div variants={slideInRight}>
            <SectionIntro
              id="artist-introduction-title"
              eyebrow={content.eyebrow}
              heading={content.heading}
              description={artistProfile.shortIntroduction}
            />
          </motion.div>

          {/* ARTIST NOTE */}
          <motion.p
            className="mt-6 border-l-2 border-[#B66A3C] pl-4 text-sm leading-7 text-[#77736F] sm:text-base"
            variants={fadeUp}>
            A closer look at {artistProfile.displayName}&apos;s musical world.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeUp} className="mt-9">
            <motion.div
              whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}>
              <Link
                href="/artist-corner"
                className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#111111] px-6 text-sm font-medium text-white transition-colors hover:bg-[#B66A3C]">
                <span className="text-white"> {content.cta}</span>
                <ArrowRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
