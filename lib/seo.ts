import type { Metadata } from "next";

import { siteConfig, siteDescription } from "@/data/site";
import { pageSeo } from "@/data/ui";
import { env } from "@/lib/env";
import { defaultLocale, localeHref, localeMeta, locales, pagePaths } from "@/lib/i18n";
import type { Locale, PageKey } from "@/lib/i18n";

/** hreflang map for a page: { nl: "/about/", en: "/en/about/", "x-default": "/about/" }. */
export function languageAlternates(page: PageKey): Record<string, string> {
  const path = pagePaths[page];
  const map: Record<string, string> = {};
  for (const locale of locales) map[locale] = localeHref(locale, path);
  map["x-default"] = localeHref(defaultLocale, path);
  return map;
}

/** Social preview image generated per page and language (see scripts/generate-og.mjs). */
export function ogImagePath(page: PageKey, locale: Locale): string {
  return `/og/${page}-${locale}.png`;
}

/** Defaults shared by every page in a language: site title template, icons, base URL. */
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
    description: siteDescription[locale],
    // Keep Vercel preview deployments out of search results.
    ...(env.indexable ? {} : { robots: { index: false, follow: false } }),
    // White logo for dark browser themes, logo on a dark tile for light themes.
    icons: {
      icon: [
        { url: "/favicon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
        { url: "/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
      ],
    },
  };
}

/** Full metadata for one page in one language. */
export function pageMetadata(page: PageKey, locale: Locale): Metadata {
  const { title, description } = pageSeo[locale][page];
  const url = localeHref(locale, pagePaths[page]);
  const image = { url: ogImagePath(page, locale), width: 1200, height: 630, alt: title };
  // Titles copied from the reference ("Werk · Sideline") are complete, so skip the template.
  const fullTitle = title.includes(" · ") ? { absolute: title } : title;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
