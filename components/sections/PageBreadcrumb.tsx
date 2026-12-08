import { Fragment } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { pageSeo } from "@/data/ui";
import { localeHref, pagePaths, type Locale, type PageKey } from "@/lib/i18n";
import { breadcrumbTrail } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

const labels = {
  nl: { nav: "Kruimelpad", back: "Terug naar" },
  en: { nav: "Breadcrumb", back: "Back to" },
} as const;

/**
 * Trail from home to the current page (same as the BreadcrumbList JSON-LD).
 * On mobile it collapses to a single "back to parent" link.
 */
export default function PageBreadcrumb({
  page,
  locale,
  className,
}: {
  page: PageKey;
  locale: Locale;
  className?: string;
}) {
  const trail = breadcrumbTrail(page);
  const parent = trail.at(-2);
  const crumb = (key: PageKey) => pageSeo[locale][key].crumb;
  const href = (key: PageKey) => localeHref(locale, pagePaths[key]);

  return (
    <Breadcrumb aria-label={labels[locale].nav} className={className}>
      {parent && (
        <Link
          href={href(parent)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-green transition-colors hover:text-evergreen sm:hidden"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {labels[locale].back} {crumb(parent).toLowerCase()}
        </Link>
      )}
      <BreadcrumbList className="hidden text-slate-green sm:flex">
        {trail.map((key, index) => {
          const last = index === trail.length - 1;
          return (
            <Fragment key={key}>
              <BreadcrumbItem>
                {last ? (
                  <BreadcrumbPage className="font-medium text-evergreen">
                    {crumb(key)}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild className={cn("hover:text-evergreen")}>
                    <Link href={href(key)}>{crumb(key)}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!last && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
