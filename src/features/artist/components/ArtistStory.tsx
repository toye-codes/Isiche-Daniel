"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ArtistStory() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white px-6 py-24 sm:px-10 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
        {/* Visual placeholder */}
        <motion.div
          className="relative aspect-[4/5] overflow-hidden bg-[#EDE5DF]"
          initial={reduce ? false : { opacity: 0, x: -30 }}
          whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#B3131B]/20 via-[#EDE5DF] to-[#111111]/20">
            <span className="text-xs tracking-[0.25em] text-[#77736F]">
              ARTIST PORTRAIT
            </span>
            <span className="mt-4 font-display text-3xl font-bold text-[#111111]">
              IMAGE PLACEHOLDER
            </span>
          </div>

          <span className="absolute bottom-7 left-7 text-xs tracking-widest text-[#111111]/60">
            THE PERSON BEHIND THE MUSIC
          </span>
        </motion.div>

        {/* Story */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}>
          <span className="text-xs font-semibold tracking-[0.2em] text-[#B3131B]">
            A LITTLE ABOUT THE ARTIST
          </span>

          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-[#111111] sm:text-5xl md:text-6xl">
            Music is more than what you hear.
          </h2>

          <div className="mt-8 space-y-5 leading-8 text-[#77736F]">
            <p>
              Every artist has a story. This is where the journey behind the
              music, the influences and the creative process will come together.
            </p>

            <p>
              From the first connection with the instrument to the experiences
              that continue to shape the sound, this section will give visitors
              a more personal understanding of the artist.
            </p>
          </div>

          <div className="mt-10 border-l-2 border-[#B3131B] pl-6">
            <p className="font-display text-2xl font-bold text-[#111111]">
              Guitar. Sound. Expression.
            </p>
            <span className="mt-2 block text-xs tracking-widest text-[#77736F]">
              THE ARTIST`&apos`S CREATIVE PHILOSOPHY
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
