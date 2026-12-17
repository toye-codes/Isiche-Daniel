"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import guitarImage from "@/images/hero_image_1.png";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export function HireHero() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden bg-background text-foreground" data-theme="dark">
      <div className="site-container grid items-center gap-8 py-16 min-[761px]:min-h-[clamp(38rem,75svh,50rem)] min-[761px]:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] min-[761px]:gap-[clamp(2rem,5vw,5rem)] min-[761px]:py-[clamp(3.5rem,7vw,6rem)]">
        <motion.div
          className="relative z-[1]"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: motionDuration.editorial, ease: easeSmooth }}
        >
          <p className="eyebrow flex items-center gap-3 text-accent-on-dark">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
            Let&apos;s work together
          </p>
          <h1 className="text-display m-0 max-w-[8ch]">
            Let&apos;s make
            <br />
            <span className="text-accent-on-dark">something</span>
            <br />
            happen.
          </h1>
          <p className="text-body mt-6 mb-0 max-w-[34rem] text-muted-foreground">
            Whether it&apos;s a live performance, a studio session or a creative collaboration, let&apos;s talk about what we can create together.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href="#enquiry" className="button button-primary bg-accent text-accent-foreground hover:bg-accent-hover">
              Tell me about your project <ArrowDown aria-hidden="true" size={16} />
            </Link>
            <span className="text-small text-muted-foreground">Availability discussed per project</span>
          </div>
        </motion.div>
        <motion.div
          className="relative mx-auto h-[clamp(17rem,68vw,24rem)] w-full max-w-[30rem] min-[761px]:mx-0 min-[761px]:h-[clamp(20rem,42vw,35rem)] min-[761px]:max-w-none"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: motionDuration.image, delay: 0.08, ease: easeSmooth }}
        >
          <Image
            src={guitarImage}
            alt="Black electric guitar"
            fill
            priority
            sizes="(max-width: 760px) 90vw, (max-width: 1024px) 44vw, 38vw"
            className="object-contain [filter:drop-shadow(0_16px_30px_rgb(0_0_0/0.14))]"
          />
          <span className="absolute right-0 bottom-3 text-label tracking-[0.18em] text-muted-foreground uppercase">
            Illustrative guitar image A� artist photography pending
          </span>
        </motion.div>
      </div>
    </section>
  );
}
