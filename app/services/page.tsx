import type { Metadata } from "next";

import CtaBanner from "@/components/sections/CtaBanner";
import FaqSection from "@/components/sections/FaqSection";
import BenefitsDark from "@/components/sections/services/BenefitsDark";
import ServiceGrid from "@/components/sections/services/ServiceGrid";
import ServicesHero from "@/components/sections/services/ServicesHero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "UI/UX design, app development, web development, AI, digital marketing and SEO. We build software that works — not \"almost ready,\" just: ready.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen w-full bg-mist">
      <ServicesHero />
      <ServiceGrid />
      <BenefitsDark />
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <FaqSection />
      </div>
      <CtaBanner eyebrow="Let's get started" />
    </main>
  );
}
