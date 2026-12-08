/**
 * Typed access to public environment variables. All are optional and have
 * safe defaults, so the site builds without a `.env` file.
 * See `.env.example` for the full list.
 */
export const env = {
  /** Canonical site origin used for metadata, sitemap and robots. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sidelineagency.nl",
  /** Google Analytics 4 measurement ID (e.g. G-XXXXXXX). Analytics is off when unset. */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  /**
   * False on Vercel preview and development deployments, so they get noindex.
   * Production and builds outside Vercel (VERCEL_ENV unset) stay indexable.
   */
  indexable: !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production",
} as const;
