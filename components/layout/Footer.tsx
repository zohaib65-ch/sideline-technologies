import Link from "next/link";
import type React from "react";
import { X } from "lucide-react";

import { footerSocialLinks, navLinks, siteConfig } from "@/data/site";

// Lucide ships no brand logos (removed in v1), so LinkedIn and Facebook keep
// their brand-colored marks. Everything else uses lucide-react.
function LinkedInIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#0077B5" />
      <text
        x="24"
        y="34"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="bold"
        fontSize="28"
        fill="white"
      >
        in
      </text>
    </svg>
  );
}

function XIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex size-10 items-center justify-center rounded-full bg-black"
    >
      <X className="size-5 text-white" strokeWidth={3} />
    </span>
  );
}

function FacebookIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#1877F2" />
      <text
        x="24"
        y="35"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="bold"
        fontSize="22"
        fill="white"
      >
        f
      </text>
    </svg>
  );
}

const socialIcons: Record<string, () => React.JSX.Element> = {
  LinkedIn: LinkedInIcon,
  X: XIcon,
  Facebook: FacebookIcon,
};

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center bg-mist px-4 pb-6 pt-12 text-center tracking-brand">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <p className="mb-3 mt-16 text-4xl font-medium uppercase tracking-tight text-forest md:text-5xl">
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
              className="text-sm font-medium uppercase tracking-wide text-forest hover:underline sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mb-10 mt-12 flex flex-row gap-8">
          {footerSocialLinks.map(({ label, href }) => {
            const Icon = socialIcons[label];
            return (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition hover:opacity-80"
              >
                {Icon && <Icon />}
              </a>
            );
          })}
        </div>

        <address className="flex flex-col items-center gap-5 text-xs font-bold not-italic text-forest sm:text-sm">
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

        <p className="mt-6 text-xs font-bold text-forest">{siteConfig.legal}</p>
      </div>
    </footer>
  );
}
