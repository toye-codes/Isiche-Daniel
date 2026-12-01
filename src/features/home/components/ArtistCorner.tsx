"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import guitarArtwork from "@/images/hero_image_1.png";
import { createArtistProfile } from "@/features/artist";
import { homeCopy } from "../data/homeCopy";
import { SectionIntro } from "./SectionIntro";
import { fadeUp, imageReveal, slideInLeft, staggerContainer } from "@/components/motion/reveal";

export function ArtistCorner({ artistName }: { artistName: string }) {
  const content = homeCopy.artistCorner;
  const artistProfile = createArtistProfile(artistName);
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <section className="editorial-section artist-corner" aria-labelledby="artist-corner-title">
        <div className="site-container editorial-section__grid editorial-section__grid--reverse">
          <div className="editorial-section__copy">
            <SectionIntro id="artist-corner-title" eyebrow={content.eyebrow} heading={content.heading} description={artistProfile.cornerIntroduction} />
            <Link className="button button-primary" href="/artist-corner">{content.cta} <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <figure className="artist-visual artist-visual--corner">
            <Image src={guitarArtwork} alt="Black electric guitar, an illustrative detail for the artist's corner" fill sizes="(max-width: 800px) 90vw, 46vw" className="artist-visual__image artist-visual__image--detail" />
            <div className="artist-visual__wordmark" aria-hidden="true"><span>STRINGS</span><span>SOUND</span><span>STORY</span></div>
            <figcaption className="artist-visual__caption">A visual placeholder — artist story coming soon</figcaption>
          </figure>
        </div>
      </section>
    );
  }

  return (
    <section className="editorial-section artist-corner" aria-labelledby="artist-corner-title">
      <div className="site-container editorial-section__grid editorial-section__grid--reverse">
        <motion.div
          className="editorial-section__copy"
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={slideInLeft}>
            <SectionIntro id="artist-corner-title" eyebrow={content.eyebrow} heading={content.heading} description={artistProfile.cornerIntroduction} />
          </motion.div>
          <motion.div variants={fadeUp}>
            <motion.span whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }} style={{ display: "inline-flex" }}>
              <Link className="button button-primary" href="/artist-corner">{content.cta} <ArrowRight aria-hidden="true" size={16} /></Link>
            </motion.span>
          </motion.div>
        </motion.div>
        <motion.figure
          className="artist-visual artist-visual--corner"
          variants={imageReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <Image src={guitarArtwork} alt="Black electric guitar, an illustrative detail for the artist's corner" fill sizes="(max-width: 800px) 90vw, 46vw" className="artist-visual__image artist-visual__image--detail" />
          <div className="artist-visual__wordmark" aria-hidden="true"><span>STRINGS</span><span>SOUND</span><span>STORY</span></div>
          <figcaption className="artist-visual__caption">A visual placeholder — artist story coming soon</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
