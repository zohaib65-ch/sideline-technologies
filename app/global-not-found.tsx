import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { nohemi } from "@/lib/fonts";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import "@/styles/globals.css";

// One 404 page serves every unknown URL, in dev and in the static export (out/404.html).
// The URL is only known in the browser, so a small inline script runs before the first
// paint: for /en/... it switches the page to English (lang, title and visible text).
// Dutch URLs keep the Dutch page.
export const metadata: Metadata = {
  title: "404 | Sideline",
  robots: { index: false },
};

const pickLanguage = `(function(){if(/^\\/en(\\/|$)/.test(location.pathname)){var d=document.documentElement;d.lang="en";d.setAttribute("data-404","en");document.title="404 | Sideline";}})();`;

const copy = {
  nl: { heading: "Deze pagina bestaat niet", home: "Naar home" },
  en: { heading: "This page doesn't exist", home: "Back to home" },
} satisfies Record<Locale, { heading: string; home: string }>;

function NotFoundView({ locale, className }: { locale: Locale; className: string }) {
  const t = copy[locale];
  return (
    <div lang={locale} className={cn("min-h-screen w-full flex-col bg-mist", className)}>
      <header className="border-b border-line">
        <div className="mx-auto flex min-h-20 w-full max-w-6xl items-center px-4 md:px-8">
          <Link
            href={localeHref(locale, pagePaths.home)}
            className="text-2xl font-bold tracking-[0.06em] text-evergreen"
          >
            SIDELINE
          </Link>
        </div>
      </header>

      <main className="relative flex w-full flex-1 items-start overflow-hidden">
        {/* Large outlined 404 behind the content. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 bottom-0 text-[38vw] leading-[0.8] font-extrabold text-transparent select-none [-webkit-text-stroke:1px_var(--color-line)] md:text-[30vw]"
        >
          404
        </span>

        <div className="relative mx-auto w-full max-w-6xl min-w-0 px-4 pt-12 pb-20 md:px-8 md:pt-20">
          <p className="mb-6 text-sm font-semibold tracking-[0.12em] text-slate-green">404</p>
          <h1 className="max-w-3xl text-[clamp(2.5rem,9vw,6rem)] leading-[1.02] font-medium tracking-tight break-words text-evergreen uppercase">
            {t.heading}
          </h1>

          <div className="mt-12 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center">
            <Button asChild variant="brand" size="pill" className="self-start px-8 py-3 text-base">
              <Link href={localeHref(locale, pagePaths.home)}>{t.home}</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function GlobalNotFound() {
  return (
    <html lang="nl" className={nohemi.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <NotFoundView locale="nl" className="flex in-data-[404=en]:hidden" />
        <NotFoundView locale="en" className="hidden in-data-[404=en]:flex" />
      </body>
    </html>
  );
}
