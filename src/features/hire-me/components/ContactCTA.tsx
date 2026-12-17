"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export function ContactCTA() {
  const reduce = useReducedMotion();
  return (
    <section className="overflow-hidden bg-background py-[clamp(3.5rem,7vw,5.5rem)] text-foreground" data-theme="dark">
      <motion.div
        className="site-container flex flex-col items-start justify-between gap-8 border-l-2 border-accent pl-6 min-[761px]:flex-row min-[761px]:items-center min-[761px]:pl-[clamp(1.25rem,4vw,3rem)]"
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: motionDuration.editorial, ease: easeSmooth }}
      >
        <div className="max-w-3xl">
          <p className="eyebrow text-muted-foreground">The next step</p>
          <h2 className="text-section-heading m-0">Good things start with a conversation.</h2>
        </div>
        <Link href="#enquiry" className="button button-inverted">
          Share your idea <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </motion.div>
    </section>
  );
}
