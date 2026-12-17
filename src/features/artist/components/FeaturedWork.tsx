"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "Selected Work 01",
    category: "Creative project",
    description: "A placeholder for a featured musical project.",
    image: "/images/placeholders/featured-work-01.jpg",
    alt: "Featured musical project",
  },
  {
    id: "02",
    title: "Selected Work 02",
    category: "Music & recording",
    description: "A placeholder for a recording or collaboration.",
    image: "/images/placeholders/featured-work-02.jpg",
    alt: "Music recording and collaboration",
  },
  {
    id: "03",
    title: "Selected Work 03",
    category: "Creative expression",
    description: "A placeholder for another creative project.",
    image: "/images/placeholders/featured-work-03.jpg",
    alt: "Musical creative expression",
  },
];

const itemStagger = [
  "mt-0",
  "mt-0 min-[1101px]:mt-16",
  "mt-0 min-[1101px]:mt-32",
];

export default function FeaturedWork() {
  const reduce = useReducedMotion();

  return (
    <section
      className="bg-surface-muted py-section"
      aria-labelledby="artist-work-title">
      <div className="site-container">
        <div className="mb-[clamp(2rem,4vw,3.5rem)] min-[761px]:flex min-[761px]:items-end min-[761px]:justify-between min-[761px]:gap-8">
          <div>
            <p className="eyebrow">A selection of work</p>

            <h2 id="artist-work-title" className="text-section-heading m-0">
              Selected work<span className="text-accent">.</span>
            </h2>
          </div>

          <p className="text-body m-0 mt-4 max-w-[28rem] text-muted-foreground min-[761px]:mt-0">
            A collection of creative projects, musical explorations and moments
            worth sharing.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 min-[421px]:grid-cols-2 min-[1101px]:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`min-w-0 ${itemStagger[index] ?? ""}`}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}>
              <div className="group relative aspect-[1.12] overflow-hidden bg-surface min-[421px]:aspect-[0.92]">
                <motion.div
                  className="absolute inset-0"
                  initial={reduce ? false : { scale: 0.88, opacity: 0 }}
                  whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 420px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <span className="text-small absolute left-5 top-5 tracking-[0.12em] text-white/75">
                  {project.id}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-[clamp(1.25rem,2vw,2rem)] text-white">
                  <span className="text-label uppercase tracking-[0.12em] text-white/75">
                    {project.category}
                  </span>

                  <h3 className="mt-3 font-display text-[clamp(1.6rem,2.5vw,2.35rem)] font-bold leading-[1.05]">
                    {project.title}
                  </h3>
                </div>

                <ArrowUpRight
                  className="absolute bottom-6 right-5 text-white/75 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                  size={20}
                />
              </div>

              <p className="text-small m-0 mt-4 text-[0.78rem] text-muted-foreground">
                {project.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
