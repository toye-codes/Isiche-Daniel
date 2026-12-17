"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import selfie_image from "@/images/profile/selfie_image.jpeg";

export default function ArtistStory() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white/90 py-section text-foreground">
      <div className="site-container grid grid-cols-1 items-center gap-[clamp(2.5rem,7vw,6rem)] min-[761px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
        {/* Artist biography */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, delay: 0.08 }}>
          <p className="eyebrow">A little about the artist</p>

          <h2 className="text-black text-section-heading m-0 mt-4 max-w-[15ch]">
            Music is more than what you hear.
          </h2>

          <div className="mt-6 grid gap-4 leading-[1.75] text-muted-foreground">
            <p className="m-0">
              Artist biography placeholder — replace with approved background,
              experience and musical identity.
            </p>

            <p className="m-0">
              Influences and creative-process details will be added when
              confirmed by the artist.
            </p>
          </div>

          {/* Artist statement */}
          <div className="mt-8 border-l-2 border-accent pl-5">
            <p className="m-0 max-w-[38rem] font-display text-subheading font-bold leading-snug">
              Every note has a story. I play to make you feel what words
              sometimes cannot express.
            </p>

            <span className="mt-3 block text-label uppercase tracking-[0.08em] text-muted-foreground">
              The music, beyond the sound.
            </span>
          </div>
        </motion.div>

        {/* Artist portrait */}
        <motion.div
          className="relative isolate h-96 overflow-hidden rounded-4xl bg-surface-muted md:h-[500px]"
          initial={reduce ? false : { opacity: 0, x: -20 }}
          whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72 }}>
          <Image
            src={selfie_image}
            alt="Artist portrait"
            fill
            sizes="(max-width: 760px) 100vw, 45vw"
            className="rounded-4xl object-cover object-center"
          />

          {/* Decorative circular frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[12%] rounded-full border border-white/40"
          />

          {/* Image caption */}
          <span className="absolute bottom-5 left-5 rounded-sm border border-border bg-black/90 px-4 py-3 text-label uppercase text-white">
            The person behind the music
          </span>
        </motion.div>
      </div>
    </section>
  );
}
