import PageSchemas from "@/components/PageSchemas";
import PageBreadcrumb from "@/components/sections/PageBreadcrumb";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ScanForm from "@/components/sections/scan/ScanForm";
import PointList from "@/components/sections/detail/PointList";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import TalkSection from "@/components/sections/detail/TalkSection";
import CtaBanner from "@/components/sections/CtaBanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { scanContent } from "@/data/scan";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

export default function ScanPage({ locale }: { locale: Locale }) {
  const s = scanContent[locale];
  const cards = [
    { ...s.freeScan, link: false },
    { ...s.assess, link: true },
    { ...s.data, link: false },
  ];

  return (
    <main className="min-h-screen w-full bg-mist">
      <PageSchemas page="scan" locale={locale} />
      <section className="w-full pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 md:px-8">
          <div className="flex flex-col gap-6">
            <PageBreadcrumb page="scan" locale={locale} className="mb-2" />
            <p className="-mb-2 text-[13px] tracking-[.12em] text-slate-green uppercase">
              {s.eyebrow}
            </p>
            <h1 className="text-3xl leading-[1.1] font-medium tracking-tight text-evergreen uppercase sm:text-4xl lg:text-5xl">
              {s.title}
            </h1>
            <p className="max-w-3xl text-lg text-evergreen md:text-xl">{s.lead}</p>
          </div>
          <PointList
            items={s.points}
            className="grid grid-cols-1 gap-6 border-y border-line py-8 md:grid-cols-3"
          />
          <ScanForm locale={locale} />
        </div>
      </section>

      <section className="w-full bg-abyss py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading tone="dark" title={s.compareTitle} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <Card
                key={card.title}
                className="gap-4 rounded-2xl border-line-dark bg-transparent text-mint shadow-none"
              >
                <CardHeader>
                  <CardTitle className="text-xl font-medium text-white">
                    <h3>{card.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 text-base">
                  <p>{card.description}</p>
                  {card.link && (
                    <Link
                      href={localeHref(locale, pagePaths.codeguard)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-white uppercase hover:underline"
                    >
                      {s.codeguardLink}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <TalkSection locale={locale} />
      <CtaBanner spaced={false} locale={locale} />
    </main>
  );
}
