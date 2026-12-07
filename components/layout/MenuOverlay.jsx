"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks, siteConfig } from "@/lib/site-config";

const socialLinks = [
  { label: "LINKEDIN", href: siteConfig.social.linkedin },
  { label: "INSTAGRAM", href: siteConfig.social.instagram },
  { label: "FACEBOOK", href: siteConfig.social.facebook },
];

export default function MenuOverlay({ open, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col bg-white px-6 pb-10 pt-8 transition-all duration-300 ease-in-out md:px-20 ${
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-8 opacity-0"
      }`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="mb-8 flex items-center justify-between">
        <span className="text-xl font-medium uppercase tracking-[2px] text-black">
          {siteConfig.shortName}
        </span>
        <div className="flex items-center gap-4">
          <Link
            href="/get-in-touch"
            className="rounded-full bg-evergreen px-6 py-2 text-sm font-semibold text-white transition hover:bg-[#00332a]"
            tabIndex={open ? 0 : -1}
          >
            GET IN TOUCH
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-evergreen transition hover:bg-gray-100"
          >
            <svg width="32" height="32" fill="none" stroke="#000" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mb-8 w-full border-t border-seafoam" />

      <nav className="flex-1 overflow-y-auto" aria-label="Site menu">
        <ul className="flex flex-col gap-6 md:gap-8">
          {navLinks.map((link) => (
            <li key={link.href} className="group flex items-center">
              <Link
                href={link.href}
                tabIndex={open ? 0 : -1}
                className={`pr-6 text-4xl font-bold tracking-tight transition-colors md:text-5xl ${
                  isActive(link.href) ? "text-sage" : "text-evergreen hover:text-sage"
                }`}
              >
                {link.label}
              </Link>
              <span
                aria-hidden="true"
                className="ml-auto flex h-12 w-12 items-center justify-center rounded-full border border-evergreen transition group-hover:bg-gray-100"
              >
                <svg width="24" height="24" fill="none" stroke="#000" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mb-4 mt-10 w-full border-t border-seafoam" />

      <div className="flex flex-col gap-2">
        <span className="mb-2 text-sm font-medium text-slate-green">FOLLOW US</span>
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="group flex items-center gap-1 text-sm font-semibold text-evergreen hover:underline"
            >
              {social.label}
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="inline-block transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
