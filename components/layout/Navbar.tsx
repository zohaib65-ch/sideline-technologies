"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navLinks, phoneDisplay, siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function Navbar({ locale }: { locale: Locale }) {
  const t = ui[locale].nav;
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const pathname = usePathname() ?? "/";

  const pageLinks = navLinks[locale];

  // Transparent at the top of the page; solid mist once the user scrolls.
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

  // Lock page scroll while the full-screen mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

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
      "font-normal tracking-[.08em] whitespace-nowrap text-forest uppercase transition-transform duration-300 hover:scale-105",
      isActive(href) && "underline underline-offset-4"
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        menuOpen ? "bg-ink" : scrolled ? "bg-mist shadow-sm" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center gap-8 px-4 md:h-16 md:px-8">
        <Link
          href={hrefFor("home")}
          className="flex h-full shrink-0 items-center"
          aria-label={`${siteConfig.name} ${t.home}`}
        >
          <span
            className={cn(
              "text-xl leading-none font-medium tracking-nav uppercase transition-colors md:text-2xl",
              menuOpen ? "text-white" : "text-black"
            )}
          >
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
            <Link href={hrefFor("contact")}>{t.startProject}</Link>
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
            className={cn(
              "rounded-full transition-colors",
              menuOpen
                ? "text-white hover:bg-white/10 hover:text-white"
                : "text-forest hover:bg-mint hover:text-forest"
            )}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-7" />
            ) : (
              <Menu aria-hidden="true" className="size-7" />
            )}
          </Button>
        </div>
      </div>

      {/* Small screens: full-screen menu below the header bar. */}
      <nav
        id="mobile-menu"
        aria-label={t.mobile}
        hidden={!menuOpen}
        className="fixed inset-x-0 top-12 bottom-0 overflow-y-auto bg-ink text-white md:top-16 lg:hidden"
      >
        <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 pt-6 pb-8 md:px-8">
          <ul className="flex flex-col border-t border-white/10">
            {pageLinks.map((link, index) => {
              const href = hrefFor(link.page);
              const active = isActive(href);
              return (
                <li
                  key={link.page}
                  className="animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-3"
                  style={{ animationDelay: `${60 + index * 60}ms` }}
                >
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center gap-4 border-b border-white/10 py-4"
                  >
                    <span className="w-6 text-xs tracking-wide text-sage">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-xl font-medium tracking-tight uppercase transition-colors sm:text-2xl",
                        active ? "text-sage" : "text-white group-hover:text-sage"
                      )}
                    >
                      {link.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-6 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sage"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className="mt-auto flex animate-in flex-col gap-6 pt-10 duration-500 fill-mode-both fade-in"
            style={{ animationDelay: `${60 + pageLinks.length * 60}ms` }}
          >
            <Button
              asChild
              size="pill"
              className="w-full bg-white py-4 text-base text-ink hover:bg-mint"
            >
              <Link href={hrefFor("contact")}>
                {t.startProject}
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </Link>
            </Button>
            <div className="flex flex-col gap-2 text-sm text-[#B9C2C2]">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone aria-hidden="true" className="size-4" />
                {phoneDisplay[locale]}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail aria-hidden="true" className="size-4" />
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
