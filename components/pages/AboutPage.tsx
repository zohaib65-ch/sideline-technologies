import Image from "next/image";

import JsonLd from "@/components/JsonLd";
import StorySection from "@/components/sections/about/StorySection";
import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import StatsGrid from "@/components/sections/StatsGrid";
import { companyStats } from "@/data/about";
import { siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { faqSchema } from "@/lib/structured-data";

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = ui[locale].about;
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <JsonLd data={faqSchema(locale)} />
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-20 pb-12 md:px-8 md:pt-28">
        <h1 className="mb-8 max-w-full text-center text-4xl leading-[1.05] font-medium tracking-tight break-words text-evergreen uppercase sm:text-5xl md:text-7xl lg:text-[130px]">
          {siteConfig.shortName}
        </h1>
        <p className="mx-auto max-w-2xl text-center text-base font-normal text-evergreen md:text-xl">
          {t.intro}
        </p>
      </section>

      <section className="mx-auto mb-16 flex w-full max-w-6xl justify-center px-4 md:px-8">
        <Image
          src="/images/about-us/about-us-1.webp"
          alt={t.imageAlt}
          width={1400}
          height={933}
          priority
          className="h-auto w-full max-w-[1200px] rounded-[25px] object-cover"
        />
      </section>

      <section className="w-full bg-mist py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-2xl text-evergreen uppercase md:text-4xl">
            {t.numbers}
          </h2>
          <StatsGrid stats={companyStats[locale]} />
        </div>
      </section>

      <StorySection locale={locale} />

      <OfficeList locale={locale} title={t.offices} />

      <FaqSection locale={locale} />
    </main>
  );
}
