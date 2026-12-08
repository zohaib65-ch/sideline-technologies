/**
 * Locale setup. Dutch is the default and lives at the site root ("/about/");
 * English lives under "/en" ("/en/about/").
 */
export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "nl";

/** Values for <html lang>, Open Graph and date formatting. */
export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; intl: string }> = {
  nl: { htmlLang: "nl", ogLocale: "nl_NL", intl: "nl-NL" },
  en: { htmlLang: "en", ogLocale: "en_US", intl: "en-GB" },
};

/** Site pages, keyed by a stable id. Paths are the same in both languages. */
export const pagePaths = {
  home: "/",
  work: "/work/",
  services: "/services/",
  about: "/about/",
  careers: "/careers/",
  contact: "/get-in-touch/",
  codeguard: "/codeguard/",
  scan: "/scan/",
  serviceBuild: "/services/build/",
  serviceReplace: "/services/replace-and-extend/",
  serviceTeam: "/services/dedicated-team/",
  caseFroy: "/work/froy/",
  caseEcostyle: "/work/ecostyle/",
  caseHockeyfood: "/work/hockeyfood/",
  caseLisa: "/work/lisa/",
  caseTennisfood: "/work/tennisfood/",
  caseVandaglas: "/work/vandaglas/",
} as const;
export type PageKey = keyof typeof pagePaths;

/** Builds the URL of a path in a locale: localeHref("en", "/about/") -> "/en/about/". */
export function localeHref(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  return clean === "/" ? `/${locale}/` : `/${locale}${clean}`;
}

/** Strips the locale prefix: "/en/about/" -> "/about/". */
export function stripLocale(pathname: string): string {
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (pathname === `/${locale}` || pathname === `/${locale}/`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname || "/";
}

/** Formats an ISO date (YYYY-MM-DD) for display, e.g. "01 Feb 2025" / "01 feb 2025". */
export function formatDate(locale: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
