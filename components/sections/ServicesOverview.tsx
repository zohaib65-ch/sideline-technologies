import Link from "next/link";
import { ArrowUpRight, Hammer, RefreshCw, ShieldCheck, Users, type LucideIcon } from "lucide-react";

import { services } from "@/data/services";
import { ui } from "@/data/ui";
import { localeHref, type Locale } from "@/lib/i18n";
import type { ServiceKey } from "@/types/content";

const icons: Record<ServiceKey, LucideIcon> = {
  codeguard: ShieldCheck,
  build: Hammer,
  replace: RefreshCw,
  team: Users,
};

interface ServicesOverviewProps {
  locale: Locale;
  /** Heading level of each card title; h3 under a section heading, h2 on the services page. */
  cardHeading?: "h2" | "h3";
}

/** The four services as numbered link cards. */
export default function ServicesOverview({
  locale,
  cardHeading: Title = "h3",
}: ServicesOverviewProps) {
  const more = ui[locale].detail.more;
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {services[locale].map((service, index) => {
        const Icon = icons[service.key];
        return (
          <li key={service.key}>
            <Link
              href={localeHref(locale, service.href)}
              className="group flex h-full flex-col rounded-2xl border border-line-light bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-evergreen hover:shadow-lg md:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-full bg-mist text-evergreen transition-colors group-hover:bg-evergreen group-hover:text-white">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span className="text-sm font-semibold text-slate-green">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <Title className="mb-3 text-2xl font-medium tracking-tight text-evergreen md:text-3xl">
                {service.title}
              </Title>
              <p className="mb-8 text-base text-slate-green md:text-lg">{service.description}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-evergreen uppercase">
                {more}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
