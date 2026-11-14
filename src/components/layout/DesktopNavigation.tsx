import Link from "next/link";
import { siteNavigation } from "@/config/site-navigation";

type DesktopNavigationProps = { pathname: string };

function isCurrentRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavigation({ pathname }: DesktopNavigationProps) {
  return (
    <nav className="desktop-navigation" aria-label="Primary navigation">
      {siteNavigation.map((item) => {
        const active = isCurrentRoute(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`desktop-navigation__link${item.href === "/loopstore" ? " desktop-navigation__link--store" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
