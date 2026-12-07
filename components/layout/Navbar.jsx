"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import MenuOverlay from "@/components/layout/MenuOverlay";
import { siteConfig } from "@/lib/site-config";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const linkClass = (href) =>
    `text-sm font-semibold uppercase tracking-wide text-forest transition-transform duration-300 hover:scale-105 ${
      pathname?.startsWith(href) ? "underline underline-offset-4" : ""
    }`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-mist/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
          <Link href="/" className="flex h-full items-center" aria-label={`${siteConfig.name} home`}>
            <span className="text-2xl font-medium uppercase leading-none tracking-[2px] text-black">
              {siteConfig.shortName}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            <Link href="/services" className={linkClass("/services")}>
              Services
            </Link>
            <Link href="/careers" className={linkClass("/careers")}>
              Careers
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu overlay"
              aria-expanded={menuOpen}
              className="rounded-md px-2 py-1 text-sm font-semibold uppercase tracking-wide text-forest transition-all duration-300 hover:scale-105 hover:bg-gray-100"
            >
              Menu
            </button>
            <Link
              href="/get-in-touch"
              className="ml-4 rounded-full bg-evergreen px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#1a2f30] hover:shadow-lg"
            >
              GET IN TOUCH
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu overlay"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded text-forest transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-evergreen md:hidden"
          >
            <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
