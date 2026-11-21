"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { PropsWithChildren } from "react";

export const easeSmooth = [0.22, 1, 0.36, 1] as const;
export const motionDuration = {
  fast: 0.18,
  standard: 0.45,
  editorial: 0.72,
  image: 0.85,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: motionDuration.editorial, ease: easeSmooth } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: motionDuration.editorial, ease: easeSmooth } },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: motionDuration.editorial, ease: easeSmooth } },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { duration: motionDuration.editorial, ease: easeSmooth } },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: motionDuration.image, ease: easeSmooth } },
};

export const staggerContainer = (stagger = 0.12, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const staggerItem = fadeUp;

type RevealProps = PropsWithChildren<{
  className?: string;
  variants?: Variants;
  delay?: number;
  amount?: number;
  once?: boolean;
}>;

export function Reveal({ className, variants = fadeUp, delay = 0, amount = 0.2, once = true, children }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ className, variants, delay = 0, amount = 0.15, once = true, children }: RevealProps) {
  const reduce = useReducedMotion();
  const v = variants ?? staggerContainer();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={v}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export { motion, useReducedMotion };
