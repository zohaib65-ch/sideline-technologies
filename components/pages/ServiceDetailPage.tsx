import PageSchemas from "@/components/PageSchemas";
import PageBreadcrumb from "@/components/sections/PageBreadcrumb";
import Link from "next/link";

import CtaBanner from "@/components/sections/CtaBanner";
import DetailHero from "@/components/sections/detail/DetailHero";
import NumberedCards from "@/components/sections/detail/NumberedCards";
import PointList from "@/components/sections/detail/PointList";
import ProjectTeasers from "@/components/sections/detail/ProjectTeasers";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import TalkSection from "@/components/sections/detail/TalkSection";
import { Button } from "@/components/ui/button";
import { serviceDetails } from "@/data/service-details";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale, type PageKey } from "@/lib/i18n";
import type { ServiceDetailKey } from "@/types/content";

interface ServiceDetailPageProps {
  locale: Locale;
  service: ServiceDetailKey;
}

const serviceKeyPage = {
  build: "serviceBuild",
  replace: "serviceReplace",
  team: "serviceTeam",
} as const satisfies Record<ServiceDetailKey, PageKey>;

/** Shared template for /services/build/, /services/replace-and-extend/ and /services/dedicated-team/. */
export default function ServiceDetailPage({ locale, service }: ServiceDetailPageProps) {
  const s = serviceDetails[locale][service];
  return (
    <main className="min-h-screen w-full bg-mist">
      <PageSchemas page={serviceKeyPage[service]} locale={locale} />
      <DetailHero
        breadcrumb={<PageBreadcrumb page={serviceKeyPage[service]} locale={locale} />}
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
      >
        <div>
          <Button asChild variant="brand" size="pill" className="py-3 text-base">
            <Link href={localeHref(locale, pagePaths.contact)}>{ui[locale].detail.bookCall}</Link>
          </Button>
        </div>
      </DetailHero>

      <section className="w-full bg-abyss py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading tone="dark" title={s.introTitle} text={s.introText} />
          {s.phases && (
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {s.phases.map((phase, index) => (
                <li
                  key={phase.title}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-line-dark bg-white/[0.03] p-6 transition-colors duration-300 hover:border-sage/50 hover:bg-white/[0.06] md:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-sage/0 transition-colors duration-300 group-hover:bg-sage"
                  />
                  <span className="flex size-10 items-center justify-center rounded-full border border-sage/40 text-sm font-semibold text-sage">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 mb-3 text-xl font-medium text-white uppercase">
                    {phase.title}
                  </h3>
                  <p className="text-base text-mint/90">{phase.text}</p>
                </li>
              ))}
            </ol>
          )}
          {s.points && (
            <div className="border-t border-line-dark pt-10">
              {s.points.title && (
                <h3 className="mb-6 text-2xl font-medium text-white uppercase md:text-3xl">
                  {s.points.title}
                </h3>
              )}
              <PointList items={s.points.items} tone="dark" className="max-w-4xl" />
            </div>
          )}
        </div>
      </section>

      {s.steps && (
        <section className="w-full pt-16 md:pt-24">
          <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
            <SectionHeading title={s.steps.title} />
            <NumberedCards items={s.steps.items} columns={4} />
            {s.steps.note && (
              <p className="mt-10 max-w-4xl text-base text-slate-green md:text-lg">
                {s.steps.note}
              </p>
            )}
          </div>
        </section>
      )}

      <ProjectTeasers locale={locale} title={s.projectsTitle} projects={s.projects} />
      <TalkSection locale={locale} text={s.talkText} />
      <CtaBanner spaced={false} locale={locale} />
    </main>
  );
}
