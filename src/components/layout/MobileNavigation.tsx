"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteNavigation } from "@/config/site-navigation";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

type MobileNavigationProps = {
  pathname: string;
  onNavigate: () => void;
  isOpen: boolean;
};

function isCurrentRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation({ pathname, onNavigate, isOpen }: MobileNavigationProps) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.nav
          className="mobile-navigation"
          id="mobile-primary-navigation"
          aria-label="Mobile primary navigation"
          aria-hidden={!isOpen}
          inert={!isOpen}
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: motionDuration.standard, ease: easeSmooth }}
        >
          <p className="eyebrow mobile-navigation__label">Explore</p>
          <ul>
            {siteNavigation.map((item, index) => {
              const active = isCurrentRoute(pathname, item.href);
              return (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={reduce ? undefined : { opacity: 1, x: 0 }}
                  transition={{ duration: motionDuration.standard, delay: reduce ? 0 : 0.04 + index * 0.06, ease: easeSmooth }}
                >
                  <Link
                    className="mobile-navigation__link"
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="mobile-navigation__index" aria-hidden="true">0{index + 1}</span>
                    <span>{item.label}</span>
                    <ArrowRight className="mobile-navigation__arrow" aria-hidden="true" size={16} />
                  </Link>
                </motion.li>
              );
            })}
          </ul>
          <p className="mobile-navigation__note">Guitar · loops · lessons</p>
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}
