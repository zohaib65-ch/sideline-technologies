import { MapPin } from "lucide-react";

import { offices } from "@/data/site";
import type { Locale } from "@/lib/i18n";

interface OfficeListProps {
  locale: Locale;
  title: string;
}

export default function OfficeList({ locale, title }: OfficeListProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-20 md:px-8">
      <h2 className="mb-12 text-left text-3xl text-forest uppercase md:mb-16 md:text-4xl">
        {title}
      </h2>
      {offices[locale].map((office) => (
        <div
          key={office.city}
          className="flex flex-col gap-6 border-t border-line py-10 md:flex-row md:items-end md:justify-between md:py-14"
        >
          <span className="block text-5xl leading-none font-medium tracking-brand break-words text-forest uppercase select-none sm:text-6xl md:text-7xl lg:text-[120px]">
            {office.city}
          </span>
          <address className="flex items-start gap-3 text-base text-forest not-italic md:min-w-56 md:text-lg">
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-slate-green" />
            <span className="flex flex-col">
              {office.lines.map((line, index) => (
                <span key={line} className={index === 0 ? "font-semibold" : undefined}>
                  {line}
                </span>
              ))}
            </span>
          </address>
        </div>
      ))}
    </section>
  );
}
