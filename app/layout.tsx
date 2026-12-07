import type { Metadata } from "next";
import type React from "react";
import localFont from "next/font/local";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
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
    <html lang="en" className={nohemi.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <div className="pt-12 md:pt-16">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
