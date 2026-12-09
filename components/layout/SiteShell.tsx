import type React from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

import JsonLd from "@/components/JsonLd";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PlaceholderMarks from "@/components/layout/PlaceholderMarks";
import { env } from "@/lib/env";
import { nohemi } from "@/lib/fonts";
import { localeMeta, type Locale } from "@/lib/i18n";
import { organizationSchema } from "@/lib/structured-data";

import "@/styles/globals.css";

/**
 * The <html> document for one language. Each language has its own root layout
 * (app/(nl) and app/(en)/en) so <html lang> is correct in the static HTML.
 */
export default function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={localeMeta[locale].htmlLang} className={nohemi.variable} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <JsonLd data={organizationSchema(locale)} />
        <Navbar locale={locale} />
        <div className="pt-12 md:pt-16">{children}</div>
        <Footer locale={locale} />
        <PlaceholderMarks />
      </body>
      {env.gaId && <GoogleAnalytics gaId={env.gaId} />}
    </html>
  );
}
