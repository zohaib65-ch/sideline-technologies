"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Equal as MenuIcon } from "lucide-react";

import MenuOverlay from "@/components/layout/MenuOverlay";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const pathname = usePathname();

  // Close the overlay whenever the route changes. Scroll locking is handled
  // by the Dialog primitive inside MenuOverlay.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Transparent at the top of the page; solid gray once the user scrolls.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (href: string): string =>
    cn(
      "text-sm font-semibold uppercase tracking-wide text-forest transition-transform duration-300 hover:scale-105",
      pathname?.startsWith(href) && "underline underline-offset-4"
    );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
          scrolled ? "bg-mist shadow-sm" : "bg-transparent"
        )}
      >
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
            <Button
              variant="ghost"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu overlay"
              aria-expanded={menuOpen}
              className="h-auto px-2 py-1 text-sm font-semibold uppercase tracking-wide text-forest duration-300 hover:scale-105 hover:bg-gray-100 hover:text-forest"
            >
              Menu
            </Button>
            <Button
              asChild
              variant="brand"
              size="pill"
              className="ml-4 duration-300 hover:scale-105 hover:shadow-lg"
            >
              <Link href="/get-in-touch">GET IN TOUCH</Link>
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon-lg"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu overlay"
            aria-expanded={menuOpen}
            className="rounded text-forest hover:bg-gray-100 hover:text-forest focus-visible:ring-2 focus-visible:ring-evergreen md:hidden"
          >
            <MenuIcon aria-hidden="true" className="size-8" />
          </Button>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
