import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homeContent } from "@/data/home";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

/** Homepage teaser for CodeGuard: "Who has actually read your code?". */
export default function CodeGuardBlock({ locale }: { locale: Locale }) {
  const t = homeContent[locale].codeguard;
  return (
    <section className="w-full bg-abyss py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 md:px-8 lg:grid-cols-[3fr_2fr] lg:items-end">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-sage uppercase md:text-base">
            <ShieldCheck aria-hidden="true" className="size-5" />
            {t.eyebrow}
          </p>
          <h2 className="mb-6 text-2xl font-medium tracking-tight text-white uppercase sm:text-3xl md:text-5xl">
            {t.title}
          </h2>
          <p className="max-w-2xl text-base text-mint md:text-lg">{t.text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start">
          <Button
            asChild
            size="pill"
            className="rounded-full bg-white py-3 text-base text-evergreen hover:bg-mint"
          >
            <Link href={localeHref(locale, pagePaths.scan)}>{t.scanButton}</Link>
          </Button>
          <Link
            href={localeHref(locale, pagePaths.codeguard)}
            className="inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-white uppercase underline-offset-4 hover:underline"
          >
            {t.moreLink}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
