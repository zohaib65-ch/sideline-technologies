import type { Metadata } from "next";
import Image from "next/image";

import StorySection from "@/components/sections/about/StorySection";
import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import StatsGrid from "@/components/sections/StatsGrid";
import { companyStats } from "@/data/about";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "We're a software company. We build things that work. No fluff. 35+ senior developers, 300+ years of combined experience.",
  alternates: { canonical: "/about" },
};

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
