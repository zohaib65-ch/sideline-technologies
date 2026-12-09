"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ui } from "@/data/ui";
import { localeHref, type Locale } from "@/lib/i18n";

interface ErrorViewProps {
  locale: Locale;
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorView({ locale, error, reset }: ErrorViewProps) {
  const t = ui[locale].error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-mist px-4 text-center">
      <p className="mb-4 text-7xl font-extrabold text-forest uppercase sm:text-8xl md:text-9xl">
        {t.badge}
      </p>
      <h1 className="mb-4 text-2xl font-bold text-evergreen uppercase md:text-3xl">{t.title}</h1>
      <p className="mb-8 max-w-md text-base text-evergreen md:text-lg">{t.text}</p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="brand" size="pill" className="px-8 py-3 text-base" onClick={reset}>
          {t.retry}
        </Button>
        <Button asChild variant="brand-outline" size="pill" className="px-8 py-3 text-base">
          <Link href={localeHref(locale, "/")}>{t.home}</Link>
        </Button>
      </div>
    </main>
  );
}
