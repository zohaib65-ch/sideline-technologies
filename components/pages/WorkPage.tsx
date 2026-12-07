import CaseStudyCard from "@/components/sections/work/CaseStudyCard";
import CtaBanner from "@/components/sections/CtaBanner";
import { caseStudies } from "@/data/projects";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function WorkPage({ locale }: { locale: Locale }) {
  const t = ui[locale].work;
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <div className="w-full flex-1">
        <section className="mx-auto w-full max-w-6xl px-4 pt-16 pb-8 md:px-8 md:pt-24">
          <h1 className="mb-6 max-w-full text-left text-3xl leading-[1.05] font-medium tracking-tight break-words text-evergreen uppercase sm:text-5xl md:text-7xl lg:text-[140px]">
            {t.title}
          </h1>
          <p className="mb-12 max-w-5xl text-lg text-evergreen md:text-xl">{t.intro}</p>
        </section>
        {caseStudies[locale].map((project) => (
          <CaseStudyCard key={project.title} locale={locale} project={project} />
        ))}
      </div>
      <CtaBanner locale={locale} eyebrow={ui[locale].cta.eyebrowWork} />
    </main>
  );
}
