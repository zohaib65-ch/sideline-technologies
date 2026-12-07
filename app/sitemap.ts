import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/site";
import { localeHref, locales, pagePaths, type PageKey } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";

export const dynamic = "force-static";

const absolute = (path: string): string => new URL(path, siteConfig.url).toString();

/** Every page in every language, each listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  // The site is static, so "last modified" is the moment it was built.
  const lastModified = new Date();
  const pages = Object.keys(pagePaths) as PageKey[];

  return pages.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(page)).map(([lang, path]) => [lang, absolute(path)])
    );
    return locales.map((locale) => ({
      url: absolute(localeHref(locale, pagePaths[page])),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
