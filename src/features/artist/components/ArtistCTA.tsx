"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function ArtistCTA() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#80523D] py-16 text-[#FAF8F3]">
      {/* Decorative circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-48 aspect-square w-[min(48vw,38rem)] rounded-full border border-white/10"
      />

      <motion.div
        className="site-container relative z-10"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72 }}>
        <p className=" mb-8 text-white font-bold text-2xl">
          Let&apos;s create something
        </p>

        <div className="flex flex-col justify-between gap-8 min-[761px]:flex-row min-[761px]:items-center">
          <div className="max-w-[58rem]">
            <h2 className="text-section-heading m-0 max-w-[18ch] text-[#FAF8F3]">
              Have a Sound in Mind? Let&apos;s Bring It to Life.
            </h2>

            <p className="text-body m-0 mt-6 max-w-[42rem] text-[#FAF8F3]/85">
              Have a project, performance or creative idea in mind? Get in touch
              and let&apos;s talk about how we can make it happen.
            </p>
          </div>

          <Link href="/hire-me">
            <span className="inline-flex shrink-0 items-center justify-center gap-5 rounded-full bg-[#111111] px-8 py-5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-[#111111]">
              Work with the artist
              <ArrowUpRight aria-hidden="true" size={19} />
            </span>
          </Link>
        </div>

        <p className="text-label mt-16 uppercase tracking-[0.16em] text-[#E9C1AA]">
          Let&apos;s talk / 07
        </p>
      </motion.div>
    </section>
  );
}
