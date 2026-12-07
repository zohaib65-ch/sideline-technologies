import type { Metadata } from "next";
import type React from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import localFont from "next/font/local";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";
import { env } from "@/lib/env";

import "@/styles/globals.css";

const nohemi = localFont({
  src: [
    { path: "./fonts/Nohemi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Nohemi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Nohemi-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Nohemi-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Nohemi-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-nohemi",
  display: "swap",
});

// Static social preview image (public/og-image.png, 1200x630).
const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: software that's actually used`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // White logo for dark browser themes, logo on a dark tile for light themes.
  icons: {
    icon: [
      { url: "/favicon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [ogImage.url],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  sameAs: [siteConfig.social.linkedin],
  address: siteConfig.offices.map((office) => ({
    "@type": "PostalAddress",
    addressLocality: office.city,
    addressCountry: office.country,
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nohemi.variable} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <div className="pt-12 md:pt-16">{children}</div>
        <Footer />
      </body>
      {env.gaId && <GoogleAnalytics gaId={env.gaId} />}
    </html>
  );
}
