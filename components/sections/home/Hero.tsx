import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { homeContent } from "@/data/home";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface HeroCardProps {
  href: string;
  eyebrow: string;
  title: string;
  text: string;
  dark?: boolean;
}

function HeroCard({ href, eyebrow, title, text, dark }: HeroCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col gap-2 rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:gap-3 md:p-8",
        dark ? "bg-abyss text-mint" : "border border-line-light bg-white text-slate-green"
      )}
    >
      <span
        className={cn(
          "text-xs font-semibold tracking-wide uppercase",
          dark ? "text-sage" : "text-slate-green"
        )}
      >
        {eyebrow}
      </span>
      <span
        className={cn(
          "flex items-center justify-between gap-4 text-xl font-medium tracking-tight sm:text-2xl md:text-3xl",
          dark ? "text-white" : "text-evergreen"
        )}
      >
        {title}
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:size-11",
            dark
              ? "border-white/30 group-hover:bg-white group-hover:text-evergreen"
              : "border-evergreen group-hover:bg-evergreen group-hover:text-white"
          )}
        >
          <ArrowUpRight aria-hidden="true" className="size-5" />
        </span>
      </span>
      <span className="text-sm sm:text-base">{text}</span>
    </Link>
  );
}

export default function Hero({ locale }: { locale: Locale }) {
  const t = homeContent[locale].hero;
  return (
    <section className="relative -mt-12 flex min-h-svh w-full items-center overflow-hidden bg-mist pt-28 pb-12 md:-mt-16 md:pt-36 md:pb-16">
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-0 opacity-15 blur-[1px] select-none"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 md:px-8">
        <h1 className="max-w-5xl text-[28px] leading-[1.05] font-medium tracking-tight text-ink uppercase sm:text-4xl md:text-6xl lg:text-7xl">
          {t.title}
        </h1>
        <p className="max-w-3xl text-sm text-ink sm:text-base md:text-lg">{t.text}</p>
        <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
          <HeroCard href={localeHref(locale, pagePaths.contact)} dark {...t.start} />
          <HeroCard href={localeHref(locale, pagePaths.scan)} {...t.scan} />
        </div>
      </div>
    </section>
  );
}
