"use client";

import { motion, useReducedMotion } from "motion/react";
import { engagementTypes } from "../types/inquiry";

const details = [
  "Bring the right energy and musicianship to your event, from intimate sets to bigger stages.",
  "Add expressive guitar to your recording session with a collaborative, song-first approach.",
  "Get considered guitar parts recorded for your track, wherever you’re producing from.",
  "Build something new together, from co-writing and arranging to creative experiments.",
  "Have another idea in mind? Share the outline and we can explore what makes sense.",
];

export function ServicesSection() {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="scroll-mt-24 bg-[#fafaf8] px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }} className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#B3131B] uppercase">Ways to work together</p>
          <h2 className="font-display text-5xl leading-none font-bold sm:text-6xl md:text-7xl">Made for the music.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#77736f]">Every project starts with a conversation. Here are a few ways we can make something happen.</p>
        </motion.div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {engagementTypes.map((title, index) => (
            <motion.a key={title} href="#enquiry" initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, delay: index * 0.07 }} className="group flex min-h-56 flex-col justify-between border border-black/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B3131B]/50 hover:shadow-[0_18px_45px_rgba(17,17,17,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B3131B] sm:p-8">
              <span className="flex items-center justify-between text-xs font-bold tracking-[0.18em] text-[#77736f]">0{index + 1}<span aria-hidden="true" className="text-lg text-[#B3131B] transition-transform group-hover:translate-x-1">↗</span></span>
              <span><h3 className="font-display text-3xl font-bold sm:text-4xl">{title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-[#77736f]">{details[index]}</p></span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
