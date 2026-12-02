"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import heroImage1 from "@/images/hero_image_1.png";
import heroImage2 from "@/images/hero_image_2.png";
import heroImage3 from "@/images/hero_image_3.png";
import heroImage4 from "@/images/hero_image_4.png";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

const instrumentStudies = [heroImage4, heroImage3, heroImage2, heroImage1];

export default function HeroSection({ artistName }: { artistName: string }) {
  const reduce = useReducedMotion();
  const [activeStudy, setActiveStudy] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reduce || isPaused || activeStudy === instrumentStudies.length - 1) return;

    const timeout = window.setTimeout(() => {
      setActiveStudy((current) => current + 1);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [activeStudy, isPaused, reduce]);

  return (
    <section className="home-hero">
      <div className="home-hero__panel" aria-hidden="true" />
      <div className="home-hero__content">
        <div className="home-hero__copy">
          <motion.p
            className="eyebrow home-hero__eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: motionDuration.editorial, delay: 0.08, ease: easeSmooth }}
          >
            Guitarist <span aria-hidden="true">/</span> Musician <span aria-hidden="true">/</span> Artist
          </motion.p>
          <motion.h1
            className="text-display home-hero__title"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: motionDuration.image, delay: 0.12, ease: easeSmooth }}
          >
            {artistName}
          </motion.h1>
          <p className="home-hero__signature">Guitar, sound <span>&amp;</span> expression.</p>
          <p className="text-body home-hero__description">
            Music, lessons and guitar sounds from {artistName}.
          </p>
          <div className="home-hero__actions">
            <Link href="/loopstore" className="button button-primary">Explore the loops</Link>
            <Link href="/artist-corner" className="button button-secondary home-hero__secondary">Meet the artist</Link>
          </div>
          <span className="home-hero__index" aria-hidden="true">ISICHE DANIEL <span>—</span> 01</span>
        </div>
      </div>

      <div className="home-hero__visual" role="group" aria-label="Illustrative guitar artwork; artist photography has not been supplied">
        <div className="home-hero__guitar">
          {instrumentStudies.map((image, index) => (
            <motion.div
              key={image.src}
              className="home-hero__slide"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: index === activeStudy ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.85, ease: easeSmooth }}
            >
              <Image
                src={image}
                alt=""
                fill
                preload={index === 0}
                sizes="(max-width: 760px) 90vw, (max-width: 1024px) 58vw, 52vw"
                className="home-hero__guitar-image"
              />
            </motion.div>
          ))}
        </div>
        <div className="home-hero__visual-footer">
          <span className="home-hero__placeholder">Illustrative guitar artwork · temporary visual</span>
          <div className="home-hero__sequence">
            <span className="home-hero__sequence-count">{String(activeStudy + 1).padStart(2, "0")} / 04</span>
            <button
              className="home-hero__sequence-toggle"
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              disabled={Boolean(reduce) || activeStudy === instrumentStudies.length - 1}
              aria-label={isPaused ? "Resume image sequence" : "Pause image sequence"}
              aria-pressed={isPaused}
            >
              {isPaused ? <Play aria-hidden="true" size={14} fill="currentColor" /> : <Pause aria-hidden="true" size={14} fill="currentColor" />}
              <span>{activeStudy === instrumentStudies.length - 1 ? "Sequence complete" : isPaused ? "Resume" : "Pause"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
