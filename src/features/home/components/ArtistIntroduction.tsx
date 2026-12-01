"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import guitarArtwork from "@/images/hero_image_1.png";
import { createArtistProfile } from "@/features/artist";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";
import { fadeUp, imageReveal, slideInRight, staggerContainer } from "@/components/motion/reveal";

export function ArtistIntroduction({ artistName }: { artistName: string }) {
  const content = homeCopy.introduction;
  const artistProfile = createArtistProfile(artistName);
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <section className="editorial-section artist-introduction" aria-labelledby="artist-introduction-title">
        <div className="site-container editorial-section__grid">
          <figure className="artist-visual artist-visual--intro">
            <Image src={guitarArtwork} alt="Black electric guitar used as a temporary artist visual" fill sizes="(max-width: 800px) 90vw, 46vw" className="artist-visual__image" />
            <figcaption className="artist-visual__caption">Illustrative instrument image — replace with artist photography</figcaption>
            <span className="artist-visual__index" aria-hidden="true">—01</span>
          </figure>
          <div className="editorial-section__copy">
            <SectionIntro id="artist-introduction-title" eyebrow={content.eyebrow} heading={content.heading} description={artistProfile.shortIntroduction} />
            <p className="artist-name-note">A closer look at {artistProfile.displayName}&apos;s musical world.</p>
            <Link className="button button-primary" href="/artist-corner">{content.cta} <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="editorial-section artist-introduction" aria-labelledby="artist-introduction-title">
      <div className="site-container editorial-section__grid">
        <motion.figure
          className="artist-visual artist-visual--intro"
          variants={imageReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <Image src={guitarArtwork} alt="Black electric guitar used as a temporary artist visual" fill sizes="(max-width: 800px) 90vw, 46vw" className="artist-visual__image" />
          <figcaption className="artist-visual__caption">Illustrative instrument image — replace with artist photography</figcaption>
          <span className="artist-visual__index" aria-hidden="true">—01</span>
        </motion.figure>

        <motion.div
          className="editorial-section__copy"
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={slideInRight}>
            <SectionIntro id="artist-introduction-title" eyebrow={content.eyebrow} heading={content.heading} description={artistProfile.shortIntroduction} />
          </motion.div>
          <motion.p className="artist-name-note" variants={fadeUp}>A closer look at {artistProfile.displayName}&apos;s musical world.</motion.p>
          <motion.div variants={fadeUp}>
            <motion.span whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }} style={{ display: "inline-flex" }}>
              <Link className="button button-primary" href="/artist-corner">{content.cta} <ArrowRight aria-hidden="true" size={16} /></Link>
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
