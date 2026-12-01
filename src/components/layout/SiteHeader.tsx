"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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

    document.querySelector<HTMLElement>("#mobile-primary-navigation a")?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <motion.header
      className="site-header"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: motionDuration.editorial, ease: easeSmooth }}
    >
      <div className="site-container site-header__inner">
        <Link className="brand-lockup" href="/" aria-label={`${artistName}, home`} onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" focusable="false">
              <path d="M15 5v20.5a5.5 5.5 0 1 1-3-4.9V5h3Zm7 0v20.5a5.5 5.5 0 1 1-3-4.9V5h3Zm7 0v20.5a5.5 5.5 0 1 1-3-4.9V5h3Z" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-lockup__text">
            <span className="brand-lockup__name">{artistName}</span>
            <span className="brand-lockup__descriptor">{siteConfig.tagline}</span>
          </span>
        </Link>

        <button
          ref={menuButtonRef}
          className={`mobile-menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="mobile-menu-toggle__label">{menuOpen ? "Close" : "Menu"}</span>
          <span className="mobile-menu-toggle__icon" aria-hidden="true"><i /><i /></span>
        </button>

        <Suspense fallback={
          <>
            <DesktopNavigation pathname="" />
            <MobileNavigation pathname="" onNavigate={() => { setMenuOpen(false); menuButtonRef.current?.focus(); }} isOpen={menuOpen} />
          </>
        }>
          <RouteAwareNavigation isMenuOpen={menuOpen} onNavigate={() => { setMenuOpen(false); menuButtonRef.current?.focus(); }} />
        </Suspense>

      </div>
    </motion.header>
  );
}
