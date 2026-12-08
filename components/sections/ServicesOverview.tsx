import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { services } from "@/data/services";
import { ui } from "@/data/ui";
import { localeHref, type Locale } from "@/lib/i18n";

interface ServicesOverviewProps {
  locale: Locale;
  /** Heading level of each card title; h3 under a section heading, h2 on the services page. */
  cardHeading?: "h2" | "h3";
}

/** The four services as numbered columns, as in the reference design. */
export default function ServicesOverview({
  locale,
  cardHeading: Title = "h3",
}: ServicesOverviewProps) {
  const more = ui[locale].detail.more;
  return (
    <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
      {services[locale].map((service, index) => (
        <li key={service.key} className="border-b border-line">
          <Link
            href={localeHref(locale, service.href)}
            className="group flex h-full flex-col gap-4 py-8 pr-7 pb-9 transition-colors duration-300"
          >
            <span className="text-7xl leading-none font-medium text-line transition-colors duration-300 group-hover:text-sage">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Title className="text-2xl font-medium tracking-tight text-evergreen uppercase">
              {service.title}
            </Title>
            <p className="mb-4 text-base text-ink-soft">{service.description}</p>
            <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-evergreen uppercase">
              {more}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
