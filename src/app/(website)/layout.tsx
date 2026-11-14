import { SiteFooter, SiteHeader } from "@/components/layout";

export default function WebsiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
