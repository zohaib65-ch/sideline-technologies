import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import DetailHero from "@/components/sections/detail/DetailHero";
import NumberedCards from "@/components/sections/detail/NumberedCards";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import { Button } from "@/components/ui/button";
import { clientNames } from "@/data/cases";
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
      <DetailHero
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <ShieldCheck aria-hidden="true" className="size-5" />
            CodeGuard
          </span>
        }
        title={c.hero.title}
        lead={c.hero.lead}
      >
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
          className="flex flex-col gap-4 rounded-2xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:px-6"
        >
          <p className="shrink-0 text-xs font-semibold tracking-wide text-slate-green uppercase">
            {t.onThisPage}
          </p>
          <ul className="flex flex-wrap gap-2 text-sm font-medium text-evergreen uppercase">
            {c.sectionNav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex rounded-full border border-line-light px-4 py-2 transition-colors hover:border-evergreen hover:bg-mist"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={localeHref(locale, pagePaths.scan)}
                className="inline-flex items-center gap-1 rounded-full bg-evergreen px-4 py-2 text-white transition-colors hover:bg-abyss"
              >
                {c.scanNavLabel}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex flex-col gap-4 border-t border-line pt-8">
          <p className="text-xs font-semibold tracking-wide text-slate-green uppercase">
            {t.clientsLabel}
          </p>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-light bg-line-light sm:grid-cols-3 lg:grid-cols-6">
            {clientNames.map((name) => (
              <li
                key={name}
                className="flex items-center justify-center bg-mist px-4 py-6 text-lg font-medium text-evergreen"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section id="probleem" className="w-full scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={c.moments.title} />
          <NumberedCards items={c.moments.items} />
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
                <h3 className="text-xl font-medium text-white">{example.title}</h3>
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
