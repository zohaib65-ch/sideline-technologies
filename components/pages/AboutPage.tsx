import PageSchemas from "@/components/PageSchemas";

import StorySection from "@/components/sections/about/StorySection";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import TalkSection from "@/components/sections/detail/TalkSection";
import PeopleSection from "@/components/sections/PeopleSection";
import { aboutContent } from "@/data/about";
import type { Locale } from "@/lib/i18n";

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = aboutContent[locale];
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <PageSchemas page="about" locale={locale} />
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-20 pb-12 md:px-8 md:pt-28">
        <h1 className="mb-8 max-w-full text-center text-[28px] leading-[1.05] font-medium tracking-tight break-words text-evergreen uppercase sm:text-4xl md:text-7xl lg:text-8xl">
          {t.title}
        </h1>
        <p className="mx-auto max-w-3xl text-center text-base font-normal text-evergreen md:text-xl">
          {t.intro}
        </p>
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

      <StorySection locale={locale} />

      <PeopleSection locale={locale} content={t.people} />

      <TalkSection locale={locale} />
    </main>
  );
}
