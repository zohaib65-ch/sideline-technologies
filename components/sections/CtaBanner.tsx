import Link from "next/link";

import { ui } from "@/data/ui";
import { cn } from "@/lib/utils";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

interface CtaBannerProps {
  locale: Locale;
  eyebrow?: string;
  /** Top margin above the banner on desktop. Turn off when it follows a full-bleed section. */
  spaced?: boolean;
}

export default function CtaBanner({ locale, eyebrow, spaced = true }: CtaBannerProps) {
  const t = ui[locale].cta;
  return (
    <section
      className={cn(
        "flex w-full flex-col items-center justify-center bg-abyss px-4 py-28 text-center",
        spaced && "md:mt-28"
      )}
    >
      <div className="w-full max-w-3xl">
        <p className="mb-7 text-base font-medium tracking-wide text-white uppercase md:text-lg">
          {eyebrow ?? t.eyebrow}
        </p>
        <h2>
          <Link
            href={localeHref(locale, pagePaths.contact)}
            className="inline-block text-2xl text-white uppercase transition-colors duration-300 hover:text-gray-200 sm:text-3xl sm:whitespace-nowrap md:text-5xl lg:text-6xl"
          >
            {t.button}
            <span className="mt-2 block border-b-2 border-white" />
          </Link>
        </h2>
        <p className="mt-8 text-base font-medium text-white uppercase md:text-lg">{t.note}</p>
      </div>
    </section>
  );
}
