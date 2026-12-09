import Link from "next/link";
import type React from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import { calendarLinkProps, getCalendarHref } from "@/lib/calendar";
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
};

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2.5 text-sm font-normal tracking-wide text-white uppercase">{title}</h2>
      {children}
    </div>
  );
}

const linkClass = "text-[#B9C2C2] underline underline-offset-2 hover:text-white";

export default function Footer({ locale }: { locale: Locale }) {
  const t = footerContent[locale];
  return (
    <footer className="w-full bg-ink px-4 pt-18 pb-10 text-sm leading-[1.7] text-[#B9C2C2] md:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="min-w-0 flex-[1_1_260px]">
            <Link
              href={localeHref(locale, pagePaths.home)}
              className="text-2xl font-bold tracking-nav text-white uppercase"
            >
              {siteConfig.shortName}
            </Link>
            <p className="mt-3.5 max-w-[22em]">{t.tagline}</p>
            <div className="mt-5 flex gap-3">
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

          <div className="flex flex-wrap gap-x-14 gap-y-10">
            <Column title={t.contactTitle}>
              <ul className="flex flex-col">
                <li>
                  <a href={siteConfig.phoneHref} className={linkClass}>
                    {phoneDisplay[locale]}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a href={getCalendarHref(locale)} {...calendarLinkProps()} className={linkClass}>
                    {t.bookCall}
                  </a>
                </li>
              </ul>
            </Column>

            {offices[locale].map((office) => (
              <Column key={office.city} title={office.city}>
                <address className="flex flex-col not-italic">
                  {office.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </Column>
            ))}

            <Column title={t.servicesTitle}>
              <nav aria-label={ui[locale].footer.label}>
                <ul className="flex flex-col">
                  {t.services.map((service) => (
                    <li key={service.href}>
                      <Link href={localeHref(locale, service.href)} className={linkClass}>
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </Column>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#2C3D3E] pt-5">
          <p>
            © {new Date().getFullYear()} {legalLine[locale]}
          </p>
          <p>{t.codeguardLine}</p>
        </div>
      </div>
    </footer>
  );
}
