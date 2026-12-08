import PageSchemas from "@/components/PageSchemas";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/sections/CtaBanner";
import TalkSection from "@/components/sections/detail/TalkSection";
import FaqSection from "@/components/sections/FaqSection";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesOverview from "@/components/sections/ServicesOverview";
import type { Locale } from "@/lib/i18n";
import { faqSchema } from "@/lib/structured-data";

export default function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen w-full bg-mist">
      <PageSchemas page="services" locale={locale} />
      <JsonLd data={faqSchema(locale)} />
      <ServicesHero locale={locale} />
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-8 md:pb-24">
        <ServicesOverview locale={locale} cardHeading="h2" />
      </section>
      <FaqSection locale={locale} />
      <TalkSection locale={locale} showScan />
      <CtaBanner spaced={false} locale={locale} />
    </main>
  );
}
