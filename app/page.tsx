import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import {
  FeaturedWorkSection,
  ServicesSection,
  ProcessSection,
  ExperienceSection,
  StackSection,
} from "@/components/portfolio-sections";
import { ContactSection } from "@/components/contact-section";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <FeaturedWorkSection />
      <ServicesSection />
      <ProcessSection />
      <ExperienceSection />
      <StackSection />
      <ContactSection />
    </main>
  );
}
