"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronRight, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { menuSocialLinks, navLinks, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const pathname = usePathname();

  const isActive = (href: string): boolean =>
    href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className={cn(
          // Full-screen brand overlay instead of the default centered modal.
          "top-0 left-0 flex h-full w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-0 bg-white px-6 pb-10 pt-8 shadow-none duration-300 ease-in-out sm:max-w-none md:px-20",
          "data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100 data-[state=open]:slide-in-from-top-8 data-[state=closed]:slide-out-to-top-8"
        )}
      >
        <DialogTitle className="sr-only">Site menu</DialogTitle>

        <div className="mb-8 flex items-center justify-between">
          <span className="text-xl font-medium uppercase tracking-[2px] text-black">
            {siteConfig.shortName}
          </span>
          <div className="flex items-center gap-4">
            <Button asChild variant="brand" size="pill" className="hover:bg-[#00332a]">
              <Link href="/get-in-touch">GET IN TOUCH</Link>
            </Button>
            <DialogClose asChild>
              <Button variant="circle" size="icon-lg" aria-label="Close menu" className="ml-2">
                <X aria-hidden="true" strokeWidth={2.5} className="size-8" />
              </Button>
            </DialogClose>
          </div>
        </div>

        <div className="mb-8 w-full border-t border-seafoam" />

        <nav className="flex-1 overflow-y-auto" aria-label="Site menu">
          <ul className="flex flex-col gap-6 md:gap-8">
            {navLinks.map((link) => (
              <li key={link.href} className="group flex items-center">
                <Link
                  href={link.href}
                  className={cn(
                    "pr-6 text-4xl font-bold tracking-tight transition-colors md:text-5xl",
                    isActive(link.href) ? "text-sage" : "text-evergreen hover:text-sage"
                  )}
                >
                  {link.label}
                </Link>
                <span
                  aria-hidden="true"
                  className="ml-auto flex h-12 w-12 items-center justify-center rounded-full border border-evergreen transition group-hover:bg-gray-100"
                >
                  <ChevronRight strokeWidth={2.5} className="size-6 text-black" />
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mb-4 mt-10 w-full border-t border-seafoam" />

        <div className="flex flex-col gap-2">
          <span className="mb-2 text-sm font-medium text-slate-green">FOLLOW US</span>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {menuSocialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1 text-sm font-semibold text-evergreen hover:underline"
              >
                {social.label}
                <ArrowRight
                  aria-hidden="true"
                  className="inline-block size-3.5 transition-transform group-hover:translate-x-1"
                />
              </a>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
