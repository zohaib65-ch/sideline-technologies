import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ClientStrip from "@/components/sections/ClientStrip";
import DetailHero from "@/components/sections/detail/DetailHero";
import NumberedCards from "@/components/sections/detail/NumberedCards";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import { Button } from "@/components/ui/button";
import { codeguardContent } from "@/data/codeguard";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

/** Hero, in-page navigation, the three moments and "Who has actually read your code?". */
export default function CodeGuardIntro({ locale }: { locale: Locale }) {
  const c = codeguardContent[locale];
  const t = ui[locale].detail;
  const linkClass =
    "inline-flex items-center gap-1 font-semibold text-evergreen underline-offset-4 hover:underline";

  return (
    <>
      <DetailHero eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button asChild variant="brand" size="pill" className="py-3 text-base">
            <Link href={localeHref(locale, pagePaths.scan)}>{c.hero.primary}</Link>
          </Button>
          <Link href={localeHref(locale, pagePaths.contact)} className={`${linkClass} uppercase`}>
            {c.hero.secondary}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <p className="text-sm text-slate-green">{c.hero.note}</p>
        <p className="text-base text-evergreen">
          {c.hero.altPrompt}{" "}
          <Link href={localeHref(locale, pagePaths.serviceBuild)} className={linkClass}>
            {c.hero.altLink}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
      </DetailHero>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 md:px-8">
        <nav
          aria-label={t.onThisPage}
          className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            <p className="shrink-0 text-xs font-semibold tracking-[0.12em] text-slate-green uppercase">
              {t.onThisPage}
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium tracking-wide text-evergreen uppercase">
              {c.sectionNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex py-2 underline-offset-[6px] transition-colors hover:text-abyss hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={localeHref(locale, pagePaths.scan)}
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-evergreen px-5 py-2.5 text-sm font-medium tracking-wide text-white uppercase transition-colors hover:bg-abyss md:self-auto"
          >
            {c.scanNavLabel}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      </div>

      <ClientStrip locale={locale} band className="mt-10" />

      <section id="probleem" className="w-full scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={c.moments.title} />
          <NumberedCards items={c.moments.items} titleClassName="text-[clamp(22px,3vw,38px)]" />
          <p className="mt-8 text-base text-evergreen">
            {c.moments.footer}{" "}
            <Link href={localeHref(locale, pagePaths.services)} className={linkClass}>
              {c.moments.footerLink}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      <section className="w-full bg-abyss py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading
            tone="dark"
            eyebrow={c.read.eyebrow}
            title={c.read.title}
            text={c.read.text}
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {c.read.examples.map((example) => (
              <article key={example.title} className="flex flex-col gap-4">
                <pre className="overflow-x-auto rounded-2xl border border-line-dark bg-ink-soft p-4 text-xs leading-relaxed text-seafoam">
                  <code>{example.code}</code>
                </pre>
                <h3 className="text-[18px] font-medium text-white">{example.title}</h3>
                <p className="text-base text-mint">{example.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm text-seafoam">{c.read.disclaimer}</p>
        </div>
      </section>
    </>
  );
}
