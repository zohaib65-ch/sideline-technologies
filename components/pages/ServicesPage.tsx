import PageSchemas from "@/components/PageSchemas";
import CtaBanner from "@/components/sections/CtaBanner";
import TalkSection from "@/components/sections/detail/TalkSection";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesOverview from "@/components/sections/ServicesOverview";
import type { Locale } from "@/lib/i18n";

export default function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen w-full bg-mist">
      <PageSchemas page="services" locale={locale} />
      <ServicesHero locale={locale} />
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-8 md:pb-24">
        <ServicesOverview locale={locale} cardHeading="h2" />
      </section>
      <TalkSection locale={locale} showScan />
      <CtaBanner spaced={false} locale={locale} />
    </main>
  );
}
