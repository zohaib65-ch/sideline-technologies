import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

export default function Hero({ locale }: { locale: Locale }) {
  const t = ui[locale].home;
  return (
    <section className="relative -mt-12 flex min-h-svh w-full items-center justify-start overflow-hidden bg-mist pt-28 pb-8 md:-mt-16 md:pt-32 md:pb-12">
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-0 opacity-15 blur-[1px] select-none"
      />
      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-6xl flex-col items-start px-4 pt-6 text-left md:px-8 md:pt-8">
        <h1 className="mb-4 text-4xl leading-tight break-words text-ink uppercase sm:text-5xl md:mb-6 md:text-6xl lg:mb-8 lg:text-7xl lg:leading-[1.1] xl:text-8xl 2xl:text-9xl">
          {t.heroTitle}
        </h1>
        <p className="mb-6 max-w-xl text-sm text-ink sm:text-base md:mb-8 md:text-lg">
          {t.heroText}
        </p>
        <Button
          asChild
          className="h-auto bg-ink px-6 py-3 text-base font-medium text-white duration-300 hover:bg-evergreen-hover sm:px-7 sm:text-lg md:px-8 md:py-4"
        >
          <Link href={localeHref(locale, pagePaths.contact)}>{t.heroButton}</Link>
        </Button>
      </div>
    </section>
  );
}
