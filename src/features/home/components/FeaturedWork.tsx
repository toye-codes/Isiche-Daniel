"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { featuredWork } from "../data/featuredWork";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";
import { fadeUp, staggerContainer } from "@/components/motion/reveal";

export function FeaturedWork() {
  const content = homeCopy.work;
  const reduce = useReducedMotion();

  return (
    <section className="featured-work" aria-labelledby="featured-work-title">
      <div className="site-container">
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionIntro id="featured-work-title" eyebrow={content.eyebrow} heading={content.heading} description={content.description} className="featured-work__intro" />
        </motion.div>
        <motion.div
          className="featured-work__grid"
          variants={staggerContainer(0.13, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
        >
          {featuredWork.map((item, index) => (
            <motion.article
              key={item.id}
              className={`work-tile work-tile--${item.visualTone} work-tile--${index + 1}`}
              variants={fadeUp}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="work-tile__image-wrap">
                <motion.div style={{ position: "absolute", inset: 0 }} whileHover={reduce ? undefined : { scale: 1.03 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <Image
                    src={item.image}
                    alt="Temporary guitar visual for a future selected-work image"
                    fill
                    sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 34vw"
                    className="work-tile__image"
                  />
                </motion.div>
                <span className="work-tile__number">0{index + 1}</span>
              </div>
              <div className="work-tile__caption">
                <h3>{item.title}</h3>
                <span>Creative work — placeholder</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
