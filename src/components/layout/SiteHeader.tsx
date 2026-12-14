
"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { RouteAwareNavigation } from "./RouteAwareNavigation";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

export function SiteHeader({ artistName }: { artistName: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    document
      .querySelector<HTMLElement>("#mobile-primary-navigation a")
      ?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const handleNavigate = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <motion.header
      className="relative z-50 w-full border-b border-[#E5E2DD] bg-[#FAFAF8]"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{
        duration: motionDuration.editorial,
        ease: easeSmooth,
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 sm:py-5 lg:px-12">

        {/* Brand */}
        <Link
          className="group flex min-w-0 items-center gap-3"
          href="/"
          aria-label={`${artistName}, home`}
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5E2DD] bg-white text-[#B66A3C] transition-colors group-hover:border-[#B66A3C] sm:h-11 sm:w-11"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 40 40"
              className="h-6 w-6"
              focusable="false"
            >
              <path
                d="M15 5v20.5a5.5 5.5 0 1 1-3-4.9V5h3Zm7 0v20.5a5.5 5.5 0 1 1-3-4.9V5h3Zm7 0v20.5a5.5 5.5 0 1 1-3-4.9V5h3Z"
                fill="currentColor"
              />
            </svg>
          </span>

          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-sm font-bold uppercase tracking-[0.12em] text-[#111111] transition-colors group-hover:text-[#B66A3C] sm:text-base">
              {artistName}
            </span>

            <span className="truncate text-[9px] font-medium uppercase tracking-[0.16em] text-[#77736F] sm:text-[10px]">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          ref={menuButtonRef}
          className="group flex items-center gap-3 rounded-full border border-[#E5E2DD] bg-white px-4 py-2.5 text-[#111111] transition-colors hover:border-[#B66A3C] hover:text-[#B66A3C] lg:hidden"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
            {menuOpen ? "Close" : "Menu"}
          </span>

          <span
            className="flex w-4 flex-col gap-[5px]"
            aria-hidden="true"
          >
            <i
              className={`block h-px w-4 bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <i
              className={`block h-px w-4 bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        {/* Desktop & Mobile Navigation */}
        <Suspense
          fallback={
            <>
              <DesktopNavigation pathname="" />
              <MobileNavigation
                pathname=""
                onNavigate={handleNavigate}
                isOpen={menuOpen}
              />
            </>
          }
        >
          <RouteAwareNavigation
            isMenuOpen={menuOpen}
            onNavigate={handleNavigate}
          />
        </Suspense>

      </div>
    </motion.header>
  );
}
