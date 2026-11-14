import Link from "next/link";
import { siteNavigation } from "@/config/site-navigation";

type MobileNavigationProps = {
  pathname: string;
  onNavigate: () => void;
  isOpen: boolean;
};

function isCurrentRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation({ pathname, onNavigate, isOpen }: MobileNavigationProps) {
  return (
    <nav className="mobile-navigation" id="mobile-primary-navigation" aria-label="Mobile primary navigation" hidden={!isOpen}>
      <p className="eyebrow mobile-navigation__label">Explore</p>
      <ul>
        {siteNavigation.map((item, index) => {
          const active = isCurrentRoute(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                className="mobile-navigation__link"
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
              >
                <span className="mobile-navigation__index" aria-hidden="true">0{index + 1}</span>
                <span>{item.label}</span>
                <span className="mobile-navigation__arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mobile-navigation__note">Guitar · loops · lessons</p>
    </nav>
  );
}
