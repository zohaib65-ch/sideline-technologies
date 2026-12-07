import Link from "next/link";
import type React from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import { footerSocialLinks, legalLine, navLinks, offices, siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";
import type { SocialPlatform } from "@/types/site";

// Lucide ships no brand logos, so the official marks come from react-icons
// (Font Awesome brands). Each sits in the same size circle in its brand color.
const socialIcons: Partial<Record<SocialPlatform, { Icon: IconType; bg: string }>> = {
  linkedin: { Icon: FaLinkedinIn, bg: "bg-linkedin" },
  x: { Icon: FaXTwitter, bg: "bg-black" },
  facebook: { Icon: FaFacebookF, bg: "bg-facebook" },
  instagram: { Icon: FaInstagram, bg: "bg-instagram" },
};

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale].footer;
  return (
    <footer className="flex w-full flex-col items-center bg-mist px-4 pt-12 pb-6 text-center tracking-brand">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <p className="my-6 text-4xl font-medium tracking-tight text-forest uppercase md:text-5xl">
          {siteConfig.shortName}
        </p>

        <nav
          className="my-6 flex flex-wrap justify-center gap-x-12 gap-y-3 md:gap-x-16"
          aria-label={t.label}
        >
          {navLinks[locale].map((link) => (
            <Link
              key={link.page}
              href={localeHref(locale, pagePaths[link.page])}
              className="text-sm font-medium tracking-wide text-forest uppercase hover:underline sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="my-6 flex flex-row gap-8">
          {footerSocialLinks.map(({ id, label, href }) => {
            const icon = socialIcons[id];
            return (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition hover:opacity-80"
              >
                {icon && (
                  <span
                    aria-hidden="true"
                    className={`flex size-11 items-center justify-center rounded-full text-white ${icon.bg}`}
                  >
                    <icon.Icon className="size-5" />
                  </span>
                )}
                <span className="sr-only">{label}</span>
              </a>
            );
          })}
        </div>

        <address className="flex flex-col items-center gap-5 text-xs font-bold text-forest not-italic sm:text-sm">
          <span>{t.reachUs}</span>
          {offices[locale].map((office) => (
            <span key={office.city}>{office.label}</span>
          ))}
          <a href={`mailto:${siteConfig.email}`} className="hover:underline">
            {siteConfig.email}
          </a>
          <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="hover:underline">
            {siteConfig.phone}
          </a>
        </address>

        <p className="mt-6 text-xs font-bold text-forest">
          © {new Date().getFullYear()} {legalLine[locale]}
        </p>
      </div>
    </footer>
  );
}
