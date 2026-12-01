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
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: motionDuration.editorial, delay: i * 0.1, ease: easeSmooth } }),
  };

  return (
    <footer className="site-footer" data-theme="dark">
      <div className="site-container">
        <div className="site-footer__main">
          <motion.div className="site-footer__brand-column" variants={col} initial={reduce ? false : "hidden"} whileInView={reduce ? undefined : "show"} viewport={{ once: true, amount: 0.2 }} custom={0}>
            <Link className="footer-brand" href="/" aria-label={`${artistName}, home`}>
              <span className="footer-brand__mark" aria-hidden="true">
                <svg viewBox="0 0 40 40" focusable="false">
                  <path d="M12 8v16.5a4.5 4.5 0 1 1-3-4.2V8h3Zm9 0v16.5a4.5 4.5 0 1 1-3-4.2V8h3Zm9 0v16.5a4.5 4.5 0 1 1-3-4.2V8h3Z" fill="currentColor" />
                </svg>
              </span>
              <span>{artistName}</span>
            </Link>
            <p className="site-footer__description">{siteConfig.shortDescription}</p>
          </motion.div>

          <motion.div className="site-footer__column" variants={col} initial={reduce ? false : "hidden"} whileInView={reduce ? undefined : "show"} viewport={{ once: true, amount: 0.2 }} custom={1}>
            <h2 className="site-footer__heading">Explore</h2>
            <nav aria-label="Footer navigation">
              <ul className="site-footer__link-list">
                {siteNavigation.map((item) => (
                  <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
          </motion.div>

          <motion.div className="site-footer__column" variants={col} initial={reduce ? false : "hidden"} whileInView={reduce ? undefined : "show"} viewport={{ once: true, amount: 0.2 }} custom={2}>
            <h2 className="site-footer__heading">Around the web</h2>
            <ul className="site-footer__link-list">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer">{item.label} <ArrowUpRight aria-hidden="true" size={14} /></a>
                </li>
              ))}
              {contactEmail && <li><a href={`mailto:${contactEmail}`}>Email the studio <ArrowUpRight aria-hidden="true" size={14} /></a></li>}
            </ul>
            <p className="site-footer__social-note">TikTok link is temporary — replace it with the artist profile URL.</p>
            <Link className="site-footer__contact" href="/hire-me">Contact / Hire Me <ArrowRight aria-hidden="true" size={14} /></Link>
          </motion.div>
        </div>

        <motion.div className="site-footer__bottom" initial={reduce ? false : { opacity: 0 }} whileInView={reduce ? undefined : { opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: motionDuration.editorial, delay: 0.2, ease: easeSmooth }}>
          <span>© {new Date().getFullYear()} {artistName}</span>
          <span className="site-footer__bottom-note">Made for the love of sound.</span>
          <Link href="/" className="site-footer__back-top">Back to top <ArrowUp aria-hidden="true" size={14} /></Link>
        </motion.div>
      </div>
    </footer>
  );
}
