"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";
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
    <section id="services" className="services-section scroll-mt-24">
      <div className="site-container">
        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: motionDuration.editorial, ease: easeSmooth }} className="services-section__intro">
          <p className="eyebrow">Ways to work together</p>
          <h2 className="text-section-heading">Made for the music.</h2>
          <p className="text-body">Every project starts with a conversation. Here are a few ways we can make something happen.</p>
        </motion.div>
        <div className="services-grid">
          {engagementTypes.map((title, index) => (
            <motion.div key={title} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: motionDuration.standard, delay: index * 0.05, ease: easeSmooth }}>
              <Link href="#enquiry" className="service-card">
                <span className="service-card__index">0{index + 1}<ArrowUpRight aria-hidden="true" size={14} /></span>
                <span><h3>{title}</h3><p>{details[index]}</p></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
