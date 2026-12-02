"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ArtistStory() {
  const reduce = useReducedMotion();

  return (
    <section className="artist-story">
      <div className="site-container artist-story__grid">
        <motion.div className="artist-story__visual" role="img" aria-label="Artist portrait placeholder" initial={reduce ? false : { opacity: 0, x: -20 }} whileInView={reduce ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.72 }}>
          <div className="artist-story__visual-copy"><span>Artist portrait</span><strong>Image placeholder</strong></div>
          <span className="artist-story__caption">The person behind the music</span>
        </motion.div>
        <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.72, delay: 0.08 }}>
          <p className="eyebrow">A little about the artist</p>
          <h2 className="text-section-heading artist-story__title">Music is more than what you hear.</h2>
          <div className="artist-story__copy">
            <p>Artist biography placeholder — replace with approved background, experience and musical identity.</p>
            <p>Influences and creative-process details will be added when confirmed by the artist.</p>
          </div>
          <div className="artist-story__quote"><p>Artist statement placeholder</p><span>Replace with an approved artist statement</span></div>
        </motion.div>
      </div>
    </section>
  );
}
