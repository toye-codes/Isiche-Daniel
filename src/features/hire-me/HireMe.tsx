import { ContactCTA } from "./components/ContactCTA";
import { HireHero } from "./components/HireHero";
import { InquiryForm } from "./components/InquiryForm";
import { ServicesSection } from "./components/ServicesSection";

export function HireMe() {
  return (
    <main>
      <HireHero />
      <ServicesSection />
      <InquiryForm />
      <ContactCTA />
    </main>
  );
}
