import PageSchemas from "@/components/PageSchemas";
import Image from "next/image";

import JsonLd from "@/components/JsonLd";
import StorySection from "@/components/sections/about/StorySection";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import TalkSection from "@/components/sections/detail/TalkSection";
import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import PeopleSection from "@/components/sections/PeopleSection";
import PromiseList from "@/components/sections/PromiseList";
import StatsGrid from "@/components/sections/StatsGrid";
import { aboutContent, companyStats } from "@/data/about";
import type { Locale } from "@/lib/i18n";
import { faqSchema } from "@/lib/structured-data";

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = aboutContent[locale];
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <PageSchemas page="about" locale={locale} />
      <JsonLd data={faqSchema(locale)} />
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-20 pb-12 md:px-8 md:pt-28">
        <h1 className="mb-8 max-w-full text-center text-4xl leading-[1.05] font-medium tracking-tight break-words text-evergreen uppercase sm:text-5xl md:text-7xl lg:text-8xl">
          {t.title}
        </h1>
        <p className="mx-auto max-w-3xl text-center text-base font-normal text-evergreen md:text-xl">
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

      <section className="w-full py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-2xl text-evergreen uppercase md:text-4xl">
            {t.numbersTitle}
          </h2>
          <StatsGrid stats={companyStats[locale]} />
        </div>
      </section>

      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-2">
          <SectionHeading eyebrow={t.facts.eyebrow} title={t.facts.title} text={t.facts.text} />
          <dl className="divide-y divide-line-light self-start rounded-2xl border border-line-light px-6">
            {t.facts.items.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 py-4 text-base">
                <dt className="text-slate-green">{fact.label}</dt>
                <dd className="text-right font-medium text-evergreen">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <SectionHeading title={t.promisesTitle} />
          <PromiseList locale={locale} />
        </div>
      </section>

      <StorySection locale={locale} />

      <PeopleSection locale={locale} content={t.people} />

      <OfficeList locale={locale} title={t.officesTitle} />

      <FaqSection locale={locale} />

      <TalkSection locale={locale} />
    </main>
  );
}
