"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { siteNavigation } from "@/config/site-navigation";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

type DesktopNavigationProps = {
  pathname: string;
};

function isCurrentRoute(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavigation({ pathname }: DesktopNavigationProps) {
  const reduce = useReducedMotion();

  return (
    <nav
      className="hidden items-center gap-2 lg:flex"
      aria-label="Primary navigation">
      {siteNavigation.map((item, index) => {
        const active = isCurrentRoute(pathname, item.href);
        const isStore = item.href === "/loopstore";

        return (
          <motion.div
            key={item.href}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: motionDuration.standard,
              delay: reduce ? 0 : 0.08 + index * 0.05,
              ease: easeSmooth,
            }}
            whileHover={reduce ? undefined : { y: -1 }}>
            <Link href={item.href} aria-current={active ? "page" : undefined}>
              <span
                className={
                  isStore
                    ? "inline-flex items-center rounded-full bg-[#111111] px-5 py-2.5 text-xs md:text-sm font-semibold text-white transition-colors hover:bg-[#B66A3C]"
                    : `inline-flex items-center rounded-full px-4 py-2.5 text-xs md:text-sm font-medium transition-colors ${
                        active
                          ? "text-[#B66A3C]"
                          : "text-[#77736F] hover:text-[#111111]"
                      }`
                }>
                {item.label}
              </span>
            </Link>
          </motion.div>
        );
      })}
    </nav>
  );
}
