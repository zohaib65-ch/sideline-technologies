import Image from "next/image";

import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import StatsGrid from "@/components/sections/StatsGrid";
import { companyStats, storySections, workPrinciples } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "About Us",
  description:
    "We're a software company. We build things that work. No fluff. 35+ senior developers, 300+ years of combined experience.",
  alternates: { canonical: "/about" },
};

function StoryRow({ title, children }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
      <div className="w-full md:w-1/2">
        <h3 className="text-left text-3xl uppercase leading-tight text-white md:text-4xl">{title}</h3>
      </div>
      <div className="w-full md:w-1/2">{children}</div>
    </div>
  );
}

function StorySection() {
  return (
    <section className="w-full bg-forest py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-8">
        {storySections.map((section, index) => (
          <div key={section.title} className="contents">
            {index > 0 && <div className="my-10 border-t border-white/20" />}
            <StoryRow title={section.title}>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-prose text-justify text-base leading-relaxed text-white/90 md:text-lg">
                  {paragraph}
                </p>
              ))}
            </StoryRow>
          </div>
        ))}

        <div className="my-10 border-t border-white/20" />

        <StoryRow title="HOW WE WORK">
          <p className="mb-6 max-w-prose text-justify text-base leading-relaxed text-white/90 md:text-lg">
            Every line of code is written by someone who has done it before. We believe in quality,
            but not in perfection that never gets finished.
          </p>
          <dl className="flex flex-col gap-4">
            {workPrinciples.map((principle) => (
              <div key={principle.title}>
                <dt className="mb-1 font-bold uppercase text-white">{principle.title}</dt>
                <dd className="max-w-prose text-base leading-relaxed text-white/90 md:text-lg">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>
        </StoryRow>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-12 pt-20 md:px-8 md:pt-28">
        <h1 className="mb-8 max-w-full break-words text-center text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-evergreen sm:text-5xl md:text-7xl lg:text-[130px]">
          {siteConfig.shortName}
        </h1>
        <p className="mx-auto max-w-2xl text-center text-base font-normal text-evergreen md:text-xl">
          We&apos;re a software company. We build things that work. No fluff.
        </p>
      </section>

      <section className="mx-auto mb-16 flex w-full max-w-6xl justify-center px-4 md:px-8">
        <Image
          src="/images/about-us/about-us-1.jpg"
          alt="Tennis court, shoes, phone, and card"
          width={1200}
          height={783}
          priority
          className="h-auto w-full max-w-[1200px] rounded-[25px] object-cover"
        />
      </section>

      <section className="w-full bg-mist py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="mb-12 text-center text-2xl uppercase text-evergreen md:text-4xl">
            Our numbers
          </h2>
          <StatsGrid stats={companyStats} />
        </div>
      </section>

      <StorySection />

      <OfficeList title="Our offices" />

      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <FaqSection />
      </div>
    </main>
  );
}
