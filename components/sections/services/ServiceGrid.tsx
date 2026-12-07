import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { services } from "@/data/services";

export default function ServiceGrid() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 md:px-8 md:pt-20">
      <h2 className="mb-2 text-left text-3xl font-extrabold uppercase leading-[1.05] text-evergreen md:text-5xl">
        What we do
      </h2>
      <p className="mb-10 max-w-2xl text-base text-gray-600 md:text-lg">
        From first sketch to shipped product — the disciplines we bring to every project.
      </p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <Card
            key={service.title.join(" ")}
            className="gap-0 rounded-2xl border-[#e7e7e3] p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl md:p-7"
          >
            <Image src={service.icon} alt="" width={64} height={64} className="mb-5 block" />
            <h3 className="mb-3 text-xl font-semibold leading-tight text-ink md:text-2xl">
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
                    className="border-[#e5e5e0] bg-[#fafaf8] px-3 py-1.5 font-normal leading-none text-[#555]"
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
