"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { siteNavigation } from "@/config/site-navigation";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

type DesktopNavigationProps = { pathname: string };

function isCurrentRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavigation({ pathname }: DesktopNavigationProps) {
  const reduce = useReducedMotion();

  return (
    <nav className="desktop-navigation" aria-label="Primary navigation">
      {siteNavigation.map((item, index) => {
        const active = isCurrentRoute(pathname, item.href);
        return (
          <motion.div
            key={item.href}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: motionDuration.standard, delay: reduce ? 0 : 0.08 + index * 0.05, ease: easeSmooth }}
            whileHover={reduce ? undefined : { y: -1 }}
          >
            <Link
              href={item.href}
              className={`desktop-navigation__link${item.href === "/loopstore" ? " desktop-navigation__link--store" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          </motion.div>
        );
      })}
    </nav>
  );
}
