import PageSchemas from "@/components/PageSchemas";
import CtaBanner from "@/components/sections/CtaBanner";
import ProjectTeasers from "@/components/sections/detail/ProjectTeasers";
import TalkSection from "@/components/sections/detail/TalkSection";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function WorkPage({ locale }: { locale: Locale }) {
  const t = ui[locale].work;
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <PageSchemas page="work" locale={locale} />
      <section className="mx-auto w-full max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <h1 className="mb-6 max-w-full text-left text-4xl leading-[1.05] font-medium tracking-tight break-words text-evergreen uppercase sm:text-5xl md:text-7xl lg:text-8xl">
          {t.title}
        </h1>
        <p className="max-w-3xl text-lg text-evergreen md:text-xl">{t.intro}</p>
      </section>
      <ProjectTeasers
        locale={locale}
        title={ui[locale].detail.allCases}
        projects={["froy", "ecostyle", "tennisfood", "hockeyfood", "vandaglas", "lisa"]}
        columns={2}
        initialCount={4}
      />
      <TalkSection locale={locale} />
      <CtaBanner spaced={false} locale={locale} eyebrow={ui[locale].cta.eyebrowWork} />
    </main>
  );
}
