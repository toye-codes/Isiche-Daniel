"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  { id: "01", title: "Selected Work 01", category: "Creative project", description: "A placeholder for a featured musical project.", tone: "dark" },
  { id: "02", title: "Selected Work 02", category: "Music & recording", description: "A placeholder for a recording or collaboration.", tone: "light" },
  { id: "03", title: "Selected Work 03", category: "Creative expression", description: "A placeholder for another creative project.", tone: "accent" },
];

export default function FeaturedWork() {
  const reduce = useReducedMotion();

  return (
    <section className="artist-work" aria-labelledby="artist-work-title">
      <div className="site-container">
        <div className="artist-work__heading">
          <div>
            <p className="eyebrow">A selection of work</p>
            <h2 id="artist-work-title" className="text-section-heading">Selected work<span className="text-accent">.</span></h2>
          </div>
          <p className="text-body">A collection of creative projects, musical explorations and moments worth sharing.</p>
        </div>

        <div className="artist-work__grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`artist-work__item artist-work__item--${project.tone}`}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <div className="artist-work__art">
                <span className="artist-work__number">{project.id}</span>
                <div><span>{project.category}</span><h3>{project.title}</h3></div>
                <ArrowUpRight className="artist-work__arrow" aria-hidden="true" size={18} />
              </div>
              <p className="text-small">{project.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
