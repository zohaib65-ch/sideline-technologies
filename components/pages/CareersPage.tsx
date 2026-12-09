import PageSchemas from "@/components/PageSchemas";
import JsonLd from "@/components/JsonLd";
import CultureSection from "@/components/sections/careers/CultureSection";
import VacanciesSection from "@/components/sections/careers/VacanciesSection";
import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import StatsGrid from "@/components/sections/StatsGrid";
import { careerStats } from "@/data/careers";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { faqSchema, jobPostingSchemas } from "@/lib/structured-data";

export default function CareersPage({ locale }: { locale: Locale }) {
  const t = ui[locale].careers;
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <PageSchemas page="careers" locale={locale} />
      <JsonLd data={jobPostingSchemas(locale)} />
      <JsonLd data={faqSchema(locale)} />
      <div className="w-full flex-1">
        <section className="mx-auto mb-10 w-full max-w-6xl px-4 pt-16 pb-10 text-center md:px-8">
          <h1 className="mb-8 max-w-full text-center text-[28px] leading-[1.05] font-medium tracking-tight break-words text-forest uppercase sm:text-4xl md:text-7xl lg:text-[140px]">
            {t.title}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-forest md:text-lg md:font-medium">
            {t.intro}
          </p>
        </section>

        <section className="mx-auto mb-20 w-full max-w-6xl px-4 text-center md:px-8">
          <h2 className="mb-10 text-center text-2xl font-medium tracking-tight text-forest uppercase xs:text-3xl md:mb-12 md:text-4xl lg:text-[64px] lg:leading-[79px]">
            {t.people}
          </h2>
          <StatsGrid stats={careerStats[locale]} variant="large" />
        </section>

        <CultureSection locale={locale} />
        <OfficeList locale={locale} title={t.located} />
        <VacanciesSection locale={locale} />
        <FaqSection locale={locale} />
      </div>
    </main>
  );
}
