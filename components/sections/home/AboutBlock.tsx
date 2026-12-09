import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PromiseList from "@/components/sections/PromiseList";
import { companyStats } from "@/data/about";
import { homeContent } from "@/data/home";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

/** Homepage "About us": short story, the two key figures and the three promises. */
export default function AboutBlock({ locale }: { locale: Locale }) {
  const t = homeContent[locale].about;
  return (
    <section className="w-full pt-16 md:pt-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className="mb-6 text-2xl font-medium tracking-tight text-evergreen uppercase sm:text-3xl md:text-5xl">
              {t.title}
            </h2>
            <p className="mb-6 text-base text-slate-green md:text-lg">{t.text}</p>
            <Link
              href={localeHref(locale, pagePaths.about)}
              className="inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-evergreen uppercase underline-offset-4 hover:underline"
            >
              {t.moreLink}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-light bg-line-light">
            {companyStats[locale].map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-2 bg-white p-6 md:p-8">
                <dt className="text-xs font-semibold tracking-widest text-slate-green uppercase md:text-sm">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-medium tracking-tight text-evergreen md:text-4xl lg:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <PromiseList locale={locale} />
      </div>
    </section>
  );
}
