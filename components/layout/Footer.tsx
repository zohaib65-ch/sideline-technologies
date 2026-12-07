import Link from "next/link";
import type React from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import { footerSocialLinks, navLinks, siteConfig } from "@/data/site";
import type { SocialPlatform } from "@/types/site";

// Lucide ships no brand logos, so the official marks come from react-icons
// (Font Awesome brands). Each sits in the same size circle in its brand color.
const socialIcons: Partial<Record<SocialPlatform, { Icon: IconType; bg: string }>> = {
  linkedin: { Icon: FaLinkedinIn, bg: "bg-[#0A66C2]" },
  x: { Icon: FaXTwitter, bg: "bg-black" },
  facebook: { Icon: FaFacebookF, bg: "bg-[#1877F2]" },
  instagram: { Icon: FaInstagram, bg: "bg-[#E4405F]" },
};

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center bg-mist px-4 pt-12 pb-6 text-center tracking-brand">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <p className="mt-16 mb-3 text-4xl font-medium tracking-tight text-forest uppercase md:text-5xl">
          {siteConfig.shortName}
        </p>

        <nav
          className="mb-6 flex flex-wrap justify-center gap-x-12 gap-y-3 md:gap-x-16"
          aria-label="Footer"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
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
          <span>Reach us</span>
          {siteConfig.offices.map((office) => (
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
          © {new Date().getFullYear()} {siteConfig.legal}
        </p>
      </div>
    </footer>
  );
}
