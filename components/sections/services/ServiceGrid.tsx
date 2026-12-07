import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { services } from "@/data/services";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function ServiceGrid({ locale }: { locale: Locale }) {
  const t = ui[locale].services;
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-14 pb-16 md:px-8 md:pt-20">
      <h2 className="mb-2 text-left text-3xl leading-[1.05] font-medium text-evergreen uppercase md:text-5xl">
        {t.gridTitle}
      </h2>
      <p className="mb-10 max-w-2xl text-base text-gray-600 md:text-lg">{t.gridText}</p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services[locale].map((service) => (
          <Card
            key={service.title.join(" ")}
            className="gap-0 rounded-2xl border-line-light p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl md:p-7"
          >
            <Image src={service.icon} alt="" width={64} height={64} className="mb-5 block" />
            <h3 className="mb-3 text-xl leading-tight font-semibold text-ink md:text-2xl">
              {service.title[0]}
              <br />
              {service.title[1]}
            </h3>
            <p className="mb-6 flex-1 text-[0.9375rem] leading-relaxed text-gray-600">
              {service.description}
            </p>
            <ul className="mt-auto flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <li key={tag}>
                  <Badge
                    variant="outline"
                    className="border-line-light bg-paper px-3 py-1.5 leading-none font-normal text-graphite"
                  >
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
