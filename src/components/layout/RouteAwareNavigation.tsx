"use client";

import { usePathname } from "next/navigation";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

type RouteAwareNavigationProps = {
  isMenuOpen: boolean;
  onNavigate: () => void;
};

export function RouteAwareNavigation({ isMenuOpen, onNavigate }: RouteAwareNavigationProps) {
  const pathname = usePathname();

  return (
    <>
      <DesktopNavigation pathname={pathname} />
      <MobileNavigation pathname={pathname} onNavigate={onNavigate} isOpen={isMenuOpen} />
    </>
  );
}
