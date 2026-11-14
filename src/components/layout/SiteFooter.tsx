import Link from "next/link";
import { siteConfig } from "@/config/site";
import { siteNavigation, socialLinks } from "@/config/site-navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer" data-theme="dark">
      <div className="site-container">
        <div className="site-footer__main">
          <div className="site-footer__brand-column">
            <Link className="footer-brand" href="/" aria-label={`${siteConfig.name}, home`}>
              <span className="footer-brand__mark" aria-hidden="true">
                <svg viewBox="0 0 40 40" focusable="false">
                  <path d="M12 8v16.5a4.5 4.5 0 1 1-3-4.2V8h3Zm9 0v16.5a4.5 4.5 0 1 1-3-4.2V8h3Zm9 0v16.5a4.5 4.5 0 1 1-3-4.2V8h3Z" fill="currentColor" />
                </svg>
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="site-footer__description">{siteConfig.shortDescription}</p>
          </div>

          <div className="site-footer__column">
            <h2 className="site-footer__heading">Explore</h2>
            <nav aria-label="Footer navigation">
              <ul className="site-footer__link-list">
                {siteNavigation.map((item) => (
                  <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="site-footer__column">
            <h2 className="site-footer__heading">Around the web</h2>
            <ul className="site-footer__link-list">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer">{item.label}<span aria-hidden="true"> ↗</span></a>
                </li>
              ))}
            </ul>
            <p className="site-footer__social-note">Temporary platform links · replace with artist profile URLs.</p>
            <Link className="site-footer__contact" href="/hire-me">Contact / Hire Me <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <span className="site-footer__bottom-note">Made for the love of sound.</span>
          <Link href="/" className="site-footer__back-top">Back to top <span aria-hidden="true">↑</span></Link>
        </div>
      </div>
    </footer>
  );
}
