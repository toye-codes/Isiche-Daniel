"use client";

import { motion, useReducedMotion } from "motion/react";

const projects = [
  {
    id: "01",
    title: "Selected Work 01",
    category: "CREATIVE PROJECT",
    description: "A placeholder for a featured musical project.",
    background: "bg-[#171717]",
    text: "text-white",
  },
  {
    id: "02",
    title: "Selected Work 02",
    category: "MUSIC & RECORDING",
    description: "A placeholder for a recording or collaboration.",
    background: "bg-[#EDE5DF]",
    text: "text-[#111111]",
  },
  {
    id: "03",
    title: "Selected Work 03",
    category: "CREATIVE EXPRESSION",
    description: "A placeholder for another creative project.",
    background: "bg-[#B3131B]",
    text: "text-white",
  },
];

export default function FeaturedWork() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-[#F5F4F1] px-6 py-24 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B3131B]">
              A SELECTION OF WORK
            </span>

            <h2 className="mt-4 font-display text-4xl font-bold text-[#111111] sm:text-5xl md:text-6xl">
              Selected work<span className="text-[#B3131B]">.</span>
            </h2>
          </div>

          <p className="max-w-sm leading-7 text-[#77736F]">
            A collection of creative projects, musical explorations and moments
            worth sharing.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`group md:col-span-4 ${
                index === 1 ? "md:mt-16" : ""
              } ${index === 2 ? "md:mt-28" : ""}`}
              initial={reduce ? false : { opacity: 0, y: 35 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}>
              <div
                className={`relative flex aspect-[4/5] items-end overflow-hidden rounded-md p-7 transition-transform duration-500 group-hover:-translate-y-2 ${project.background} ${project.text}`}>
                <span className="absolute left-7 top-7 text-sm tracking-widest opacity-60">
                  {project.id}
                </span>

                <div>
                  <span className="text-[10px] tracking-[0.2em] opacity-60">
                    {project.category}
                  </span>

                  <h3 className="mt-3 font-display text-3xl font-bold">
                    {project.title}
                  </h3>
                </div>

                <span className="absolute bottom-7 right-7 text-2xl opacity-40">
                  ↗
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-[#77736F]">
                {project.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
