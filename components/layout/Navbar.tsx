"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navLinks, siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function Navbar({ locale }: { locale: Locale }) {
  const t = ui[locale].nav;
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const pathname = usePathname() ?? "/";

  // Home is reached through the logo, so it isn't repeated in the link row.
  const pageLinks = navLinks[locale].filter((link) => link.page !== "home");

  // Transparent at the top of the page; solid gray once the user scrolls.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const hrefFor = (page: keyof typeof pagePaths): string => localeHref(locale, pagePaths[page]);
  const isActive = (href: string): boolean => pathname.startsWith(href.replace(/\/$/, ""));

  const linkClass = (href: string): string =>
    cn(
      "font-medium tracking-wide whitespace-nowrap text-forest uppercase transition-transform duration-300 hover:scale-105",
      isActive(href) && "underline underline-offset-4"
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || menuOpen ? "bg-gray-200 shadow-sm" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center gap-8 px-4 md:h-16 md:px-8">
        <Link
          href={hrefFor("home")}
          className="flex h-full shrink-0 items-center"
          aria-label={`${siteConfig.name} ${t.home}`}
        >
          <span className="text-xl leading-none font-medium tracking-[2px] text-black uppercase md:text-2xl">
            {siteConfig.shortName}
          </span>
        </Link>

        {/* Large screens: all pages in one row. */}
        <nav aria-label={t.primary} className="ml-auto hidden items-center gap-8 lg:flex">
          {pageLinks.map((link) => {
            const href = hrefFor(link.page);
            return (
              <Link
                key={link.page}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn("text-sm", linkClass(href))}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            asChild
            variant="brand"
            size="pill"
            className="duration-300 hover:scale-105 hover:shadow-lg"
          >
            <Link href={hrefFor("contact")}>{t.getInTouch}</Link>
          </Button>
        </nav>

        {/* Small screens: hamburger toggles a dropdown panel. */}
        <div className="ml-auto flex items-center lg:hidden">
          <Button
            variant="ghost"
            size="icon-lg"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded text-forest hover:bg-gray-100 hover:text-forest"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-7" />
            ) : (
              <Menu aria-hidden="true" className="size-7" />
            )}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t.mobile}
        hidden={!menuOpen}
        className="border-t border-black/5 bg-gray-200 px-4 pt-2 pb-6 shadow-sm md:px-8 lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col">
          {pageLinks.map((link) => {
            const href = hrefFor(link.page);
            return (
              <li key={link.page}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={cn("block py-3 text-base", linkClass(href))}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Button asChild variant="brand" size="pill" className="mt-4 w-full py-3 text-base">
          <Link href={hrefFor("contact")}>{t.getInTouch}</Link>
        </Button>
      </nav>
    </header>
  );
}
