import Image from "next/image";

import FaqSection from "@/components/sections/FaqSection";
import { BenefitPoints } from "@/components/sections/BenefitList";
import CtaBanner from "@/components/ui/CtaBanner";
import { benefits, services } from "@/lib/content";

export const metadata = {
  title: "Services",
  description:
    "UI/UX design, app development, web development, AI, digital marketing and SEO. We build software that works — not \"almost ready,\" just: ready.",
  alternates: { canonical: "/services" },
};

function ServicesHero() {
  return (
    <section className="w-full bg-mist pb-6 pt-16 md:pb-8 md:pt-20">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h1 className="mb-2 max-w-full break-words text-left text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-forest sm:text-6xl md:mb-3 md:text-7xl lg:text-[140px] xl:text-[160px]">
          We build software that works.
        </h1>
        <p className="mb-6 max-w-4xl text-left text-base tracking-tight text-forest sm:text-lg md:mb-8 md:text-2xl">
          Not &quot;almost ready&quot; or &quot;an update is coming.&quot; Just: ready.
        </p>
      </div>
    </section>
  );
}

function ServiceGrid() {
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
          <article
            key={service.title.join(" ")}
            className="flex flex-col rounded-2xl border border-[#e7e7e3] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-xl md:p-7"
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
                <li
                  key={tag}
                  className="inline-flex items-center whitespace-nowrap rounded-full border border-[#e5e5e0] bg-[#fafaf8] px-3 py-1.5 text-xs leading-none text-[#555]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function BenefitsDark() {
  return (
    <section className="w-full bg-abyss py-6 md:py-10 lg:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="mb-3 w-full border-t border-[#2a3a39]" />
        <div className="grid w-full grid-cols-1 gap-x-4 gap-y-6 pt-4 md:grid-cols-2 md:gap-x-12 md:gap-y-12 md:pt-8 lg:gap-x-16 lg:pt-12">
          {benefits.map((benefit, index) => (
            <div key={benefit.number} className="contents">
              {index === 2 && (
                <div className="col-span-full my-6 w-full border-t border-[#2a3a39] md:my-8" />
              )}
              <article className="flex w-full flex-col gap-2 pb-10 md:gap-4 md:pb-0">
                <h2 className="mb-1 break-words text-base uppercase leading-tight tracking-tight text-white sm:text-xl md:mb-2 md:text-3xl lg:text-4xl">
                  {benefit.title}
                </h2>
                <p className="mb-2 break-words text-sm leading-relaxed text-mint sm:text-base md:mb-4 md:text-lg">
                  {benefit.description}
                </p>
                <BenefitPoints points={benefit.points} tone="light" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen w-full bg-mist">
      <ServicesHero />
      <ServiceGrid />
      <BenefitsDark />
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <FaqSection />
      </div>
      <CtaBanner eyebrow="Let's get started" />
    </main>
  );
}
