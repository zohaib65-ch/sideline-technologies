import PageSchemas from "@/components/PageSchemas";
import PageBreadcrumb from "@/components/sections/PageBreadcrumb";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";

import CtaBanner from "@/components/sections/CtaBanner";
import DetailHero from "@/components/sections/detail/DetailHero";
import PointList from "@/components/sections/detail/PointList";
import ProjectTeasers from "@/components/sections/detail/ProjectTeasers";
import TalkSection from "@/components/sections/detail/TalkSection";
import { caseDetails, projectImages } from "@/data/cases";
import { ui } from "@/data/ui";
import { localeHref, type Locale, type PageKey } from "@/lib/i18n";
import type { CaseKey } from "@/types/content";

interface CaseDetailPageProps {
  locale: Locale;
  caseKey: CaseKey;
}

const caseKeyPage = {
  froy: "caseFroy",
  ecostyle: "caseEcostyle",
  hockeyfood: "caseHockeyfood",
  lisa: "caseLisa",
  tennisfood: "caseTennisfood",
  vandaglas: "caseVandaglas",
} as const satisfies Record<CaseKey, PageKey>;

/** Shared template for the case pages under /work/. */
export default function CaseDetailPage({ locale, caseKey }: CaseDetailPageProps) {
  const c = caseDetails[locale][caseKey];
  const t = ui[locale].detail;

  const eyebrow = (
    <>
      {c.category} ·{" "}
      <Link
        href={localeHref(locale, c.service.href)}
        className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
      >
        {c.service.label}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </>
  );

  const blocks = [
    { title: t.ask, body: <p className="text-base text-evergreen md:text-lg">{c.ask}</p> },
    { title: t.did, body: <PointList items={c.did} /> },
    {
      title: t.result,
      body: (
        <div className="flex flex-col gap-6">
          <p className="text-base text-evergreen md:text-lg">{c.result}</p>
          <blockquote className="flex gap-3 rounded-2xl bg-white p-6 text-lg text-evergreen italic">
            <Quote aria-hidden="true" className="size-6 shrink-0 text-sage" />
            <p>{c.quote}</p>
          </blockquote>
        </div>
      ),
    },
  ];

  return (
    <main className="min-h-screen w-full bg-mist">
      <PageSchemas page={caseKeyPage[caseKey]} locale={locale} />
      <DetailHero
        breadcrumb={<PageBreadcrumb page={caseKeyPage[caseKey]} locale={locale} />}
        eyebrow={eyebrow}
        title={c.title}
        lead={c.lead}
      />
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cloud">
          <Image
            src={projectImages[caseKey]}
            alt={`${c.title}: ${c.category}`}
            fill
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <section className="w-full py-16 md:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 md:px-8">
          {blocks.map((block, index) => (
            <div
              key={block.title}
              className="grid grid-cols-1 gap-4 border-t border-line pt-8 md:grid-cols-[1fr_2fr] md:gap-12"
            >
              <div>
                <span className="text-sm font-semibold text-slate-green">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 text-2xl font-medium text-evergreen uppercase md:text-4xl">
                  {block.title}
                </h2>
              </div>
              <div className="max-w-3xl">{block.body}</div>
            </div>
          ))}
        </div>
      </section>

      <ProjectTeasers locale={locale} title={t.moreWork} projects={c.more} />
      <TalkSection locale={locale} />
      <CtaBanner spaced={false} locale={locale} eyebrow={ui[locale].cta.eyebrowWork} />
    </main>
  );
}
