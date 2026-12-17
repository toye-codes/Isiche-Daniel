"use client";

import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { siteConfig } from "@/config/site";
import { siteNavigation } from "@/config/site-navigation";
import { easeSmooth, motionDuration } from "@/components/motion/reveal";

type SocialLink = { label: string; href: string };

export function SiteFooter({
  artistName,
  contactEmail,
  socialLinks,
}: {
  artistName: string;
  contactEmail: string;
  socialLinks: SocialLink[];
}) {
  const reduce = useReducedMotion();

  const col: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: motionDuration.editorial,
        delay: i * 0.1,
        ease: easeSmooth,
      },
    }),
  };

  return (
    <footer className="relative isolate overflow-hidden bg-black text-white">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr] lg:gap-14 lg:py-14">
          {/* Brand column */}
          <motion.div
            variants={col}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, amount: 0.2 }}
            custom={0}
          >
            <Link
              className="inline-flex items-center gap-4 text-xl font-bold text-white transition-colors duration-200 hover:text-[#B66A3C]"
              href="/"
              aria-label={`${artistName}, home`}
            >
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-200"
                aria-hidden="true"
              >
                <svg viewBox="0 0 40 40" className="h-8 w-8" focusable="false">
                  <path
                    d="M12 8v16.5a4.5 4.5 0 1 1-3-4.2V8h3Zm9 0v16.5a4.5 4.5 0 1 1-3-4.2V8h3Zm9 0v16.5a4.5 4.5 0 1 1-3-4.2V8h3Z"
                    fill="currentColor"
                  />
                </svg>
              </span>

              <span>{artistName}</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              {siteConfig.shortDescription}
            </p>
          </motion.div>

          {/* Explore column */}
          <motion.div
            variants={col}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
          >
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-white/65">
              Explore
            </h2>

            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-4">
                {siteNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="text-sm text-white/85 transition-colors duration-200 hover:text-[#B66A3C] sm:text-base"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Around the web column */}
          <motion.div
            variants={col}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, amount: 0.2 }}
            custom={2}
          >
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-white/65">
              Around the web
            </h2>

            <ul className="flex flex-col gap-4">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    className="inline-flex items-center gap-1 text-sm text-white/85 transition-colors duration-200 hover:text-[#B66A3C] sm:text-base"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                </li>
              ))}

              {contactEmail && (
                <li>
                  <a
                    className="inline-flex items-center gap-1 text-sm text-white/85 transition-colors duration-200 hover:text-[#B66A3C] sm:text-base"
                    href={`mailto:${contactEmail}`}
                  >
                    Email the studio
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                </li>
              )}
            </ul>

            <p className="mt-5 max-w-sm text-xs leading-relaxed text-white/55">
              TikTok link is temporary — replace it with the artist profile URL.
            </p>

            <Link
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors duration-200 hover:text-[#B66A3C]"
              href="/hire-me"
            >
              Contact / Hire Me
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Footer bottom */}
        <motion.div
          className="flex flex-col gap-4 border-t border-white/20 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={reduce ? undefined : { opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: motionDuration.editorial,
            delay: 0.2,
            ease: easeSmooth,
          }}
        >
          <span>
            © {new Date().getFullYear()} {artistName}
          </span>

          <span className="sm:text-center">Made for the love of sound.</span>

          <Link
            href="/"
            className="inline-flex items-center gap-1 font-semibold text-white transition-colors duration-200 hover:text-[#B66A3C]"
          >
            Back to top
            <ArrowUp aria-hidden="true" size={14} />
          </Link>
        </motion.div>
      </div>
    </footer>
  );
}
