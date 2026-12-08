import Link from "next/link";
import type React from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { CalendarDays, Mail, Phone } from "lucide-react";

import {
  footerContent,
  footerSocialLinks,
  legalLine,
  offices,
  phoneDisplay,
  siteConfig,
} from "@/data/site";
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

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold tracking-widest text-slate-green uppercase">{title}</h2>
      {children}
    </div>
  );
}

const linkClass = "inline-flex items-center gap-2 text-forest hover:underline";

export default function Footer({ locale }: { locale: Locale }) {
  const t = footerContent[locale];
  return (
    <footer className="w-full border-t border-line bg-mist px-4 pt-16 pb-8 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <Link
              href={localeHref(locale, pagePaths.home)}
              className="text-3xl font-medium tracking-[2px] text-forest uppercase"
            >
              {siteConfig.shortName}
            </Link>
            <p className="max-w-xs text-sm text-slate-green">{t.tagline}</p>
            <div className="flex gap-3">
              {footerSocialLinks.map(({ id, label, href }) => {
                const icon = socialIcons[id];
                return (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:opacity-80"
                  >
                    {icon && (
                      <span
                        aria-hidden="true"
                        className={`flex size-10 items-center justify-center rounded-full text-white ${icon.bg}`}
                      >
                        <icon.Icon className="size-4" />
                      </span>
                    )}
                    <span className="sr-only">{label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <Column title={t.contactTitle}>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a href={siteConfig.phoneHref} className={linkClass}>
                  <Phone aria-hidden="true" className="size-4" />
                  {phoneDisplay[locale]}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                  <Mail aria-hidden="true" className="size-4" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <CalendarDays aria-hidden="true" className="size-4" />
                  {t.bookCall}
                </a>
              </li>
            </ul>
          </Column>

          {offices[locale].map((office) => (
            <Column key={office.city} title={office.city}>
              <address className="flex flex-col text-sm text-forest not-italic">
                {office.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </Column>
          ))}

          <Column title={t.servicesTitle}>
            <nav aria-label={ui[locale].footer.label}>
              <ul className="flex flex-col gap-2 text-sm">
                {t.services.map((service) => (
                  <li key={service.href}>
                    <Link href={localeHref(locale, service.href)} className={linkClass}>
                      {service.label}
                    </Link>
                  </li>
                ))}
                <li className="mt-2 border-t border-line pt-3">
                  <Link href={localeHref(locale, pagePaths.careers)} className={linkClass}>
                    {t.careers}
                  </Link>
                </li>
              </ul>
            </nav>
          </Column>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-6 text-xs text-slate-green md:flex-row md:justify-between md:gap-6">
          <p>
            © {new Date().getFullYear()} {legalLine[locale]}
          </p>
          <p className="md:text-right">{t.codeguardLine}</p>
        </div>
      </div>
    </footer>
  );
}
