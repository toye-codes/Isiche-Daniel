"use client";

import { staggerContainer, staggerItem, motion, useReducedMotion } from "@/components/motion/reveal";

type PlannedPageProps = {
  eyebrow: string;
  title: string;
  message: string;
};

export function PlannedPage({ eyebrow, title, message }: PlannedPageProps) {
  const reduce = useReducedMotion();

  return (
    <main className="planned-page">
      <section className="site-container planned-page__inner">
        {reduce ? (
          <>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="text-page-heading">{title}</h1>
            <p className="text-body">{message}</p>
            <span className="planned-page__note">This page is reserved for a future stage.</span>
          </>
        ) : (
          <motion.div variants={staggerContainer(0.14, 0.05)} initial="hidden" animate="show">
            <motion.p className="eyebrow" variants={staggerItem}>{eyebrow}</motion.p>
            <motion.h1 className="text-page-heading" variants={staggerItem}>{title}</motion.h1>
            <motion.p className="text-body" variants={staggerItem}>{message}</motion.p>
            <motion.span className="planned-page__note" variants={staggerItem}>This page is reserved for a future stage.</motion.span>
          </motion.div>
        )}
      </section>
    </main>
  );
}
