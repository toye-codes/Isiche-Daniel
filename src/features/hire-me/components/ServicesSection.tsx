"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";
import { engagementTypes } from "../types/inquiry";

const details = [
  "Bring the right energy and musicianship to your event, from intimate sets to bigger stages.",
  "Add expressive guitar to your recording session with a collaborative, song-first approach.",
  "Get considered guitar parts recorded for your track, wherever you�?Tre producing from.",
  "Build something new together, from co-writing and arranging to creative experiments.",
  "Have another idea in mind? Share the outline and we can explore what makes sense.",
];

export function ServicesSection() {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="scroll-mt-24 bg-background py-section">
      <div className="site-container">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionDuration.editorial, ease: easeSmooth }}
          className="mb-10 max-w-[44rem] min-[761px]:mb-14"
        >
          <p className="eyebrow">Ways to work together</p>
          <h2 className="text-section-heading m-0">Made for the music.</h2>
          <p className="text-body mt-5 mb-0 max-w-[36rem] text-muted-foreground">
            Every project starts with a conversation. Here are a few ways we can make something happen.
          </p>
        </motion.div>
        <div className="grid gap-4 min-[761px]:grid-cols-2 min-[981px]:grid-cols-3">
          {engagementTypes.map((title, index) => (
            <motion.div
              key={title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: motionDuration.standard, delay: index * 0.05, ease: easeSmooth }}
            >
              <Link
                href="#enquiry"
                className="group flex min-h-56 flex-col justify-between gap-8 rounded-card border border-border bg-surface p-6 text-foreground transition duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-panel motion-reduce:transform-none"
              >
                <span className="flex items-center justify-between text-label font-bold tracking-[0.15em] text-muted-foreground">
                  0{index + 1}
                  <ArrowUpRight aria-hidden="true" size={14} />
                </span>
                <span>
                  <h3 className="m-0 font-display text-[clamp(1.55rem,2.2vw,2.15rem)] leading-[1.1]">{title}</h3>
                  <p className="mt-3 mb-0 max-w-md text-small leading-relaxed text-muted-foreground">{details[index]}</p>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
