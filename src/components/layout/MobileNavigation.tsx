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
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation({
  pathname,
  onNavigate,
  isOpen,
}: MobileNavigationProps) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          className="absolute left-0 right-0 top-full z-50 border-t border-[#E5E2DD] bg-[#FAFAF8] px-5 pb-8 pt-7 shadow-xl sm:px-8 lg:hidden"
          id="mobile-primary-navigation"
          aria-label="Mobile primary navigation"
          aria-hidden={!isOpen}
          inert={!isOpen}
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{
            duration: motionDuration.standard,
            ease: easeSmooth,
          }}>
          {/* Navigation Label */}
          <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B66A3C]">
            <span className="h-px w-7 bg-[#B66A3C]" />
            Explore
          </p>

          {/* Navigation Links */}
          <ul className="flex flex-col">
            {siteNavigation.map((item, index) => {
              const active = isCurrentRoute(pathname, item.href);
              const isStore = item.href === "/loopstore";

              return (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={reduce ? undefined : { opacity: 1, x: 0 }}
                  transition={{
                    duration: motionDuration.standard,
                    delay: reduce ? 0 : 0.04 + index * 0.06,
                    ease: easeSmooth,
                  }}
                  className="border-b border-[#E5E2DD] last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={
                      isStore
                        ? "my-3 flex items-center justify-between rounded-full bg-[#111111] px-4 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#B66A3C]"
                        : `flex items-center justify-between py-4 text-sm transition-colors ${
                            active
                              ? "font-semibold text-[#B66A3C]"
                              : "font-medium text-[#111111] hover:text-[#B66A3C]"
                          }`
                    }>
                    <span className="flex items-center gap-5">
                      <span
                        className={`text-[10px] font-medium tracking-wider ${
                          isStore ? "text-white/50" : "text-[#A19B94]"
                        }`}
                        aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className={isStore ? "text-white" : undefined}>
                        {item.label}
                      </span>
                    </span>

                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className={
                        isStore
                          ? "text-white"
                          : active
                            ? "text-[#B66A3C]"
                            : "text-[#A19B94]"
                      }
                    />
                  </Link>
                </motion.li>
              );
            })}
          </ul>

          {/* Navigation Footer */}
          <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.2em] text-[#77736F]">
            Guitar <span className="mx-1 text-[#B66A3C]">·</span>
            Loops <span className="mx-1 text-[#B66A3C]">·</span>
            Lessons
          </p>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
