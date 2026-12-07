import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/sections/CtaBanner";
import FaqSection from "@/components/sections/FaqSection";
import BenefitsDark from "@/components/sections/services/BenefitsDark";
import ServiceGrid from "@/components/sections/services/ServiceGrid";
import ServicesHero from "@/components/sections/services/ServicesHero";
import type { Locale } from "@/lib/i18n";
import { faqSchema } from "@/lib/structured-data";

export default function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen w-full bg-mist">
      <JsonLd data={faqSchema(locale)} />
      <ServicesHero locale={locale} />
      <ServiceGrid locale={locale} />
      <BenefitsDark locale={locale} />
      <FaqSection locale={locale} />
      <CtaBanner locale={locale} />
    </main>
  );
}
