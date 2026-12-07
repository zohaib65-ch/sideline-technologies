import type { Metadata } from "next";

import CultureSection from "@/components/sections/careers/CultureSection";
import VacanciesSection from "@/components/sections/careers/VacanciesSection";
import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import StatsGrid from "@/components/sections/StatsGrid";
import { careerStats } from "@/data/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work on software that companies truly rely on. And that you can be proud of. See current vacancies at Sideline Technologies.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <div className="w-full flex-1">
        <section className="mx-auto mb-10 w-full max-w-6xl px-4 pt-16 pb-10 text-center md:px-8">
          <h1 className="mb-8 max-w-full text-center text-3xl leading-[1.05] font-medium tracking-tight break-words text-forest uppercase sm:text-5xl md:text-7xl lg:text-[140px]">
            Join us
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-forest md:text-lg md:font-medium">
            Work on software that companies truly rely on. And that you can be proud of.
          </p>
        </section>

        <section className="mx-auto mb-20 w-full max-w-6xl px-4 text-center md:px-8">
          <h2 className="mb-10 text-center text-2xl font-medium tracking-tight text-forest uppercase xs:text-3xl md:mb-12 md:text-4xl lg:text-[64px] lg:leading-[79px]">
            Our people
          </h2>
          <StatsGrid stats={careerStats} variant="large" />
        </section>

        <CultureSection />
        <OfficeList title="Where we're located" />
        <VacanciesSection />
        <FaqSection />
      </div>
    </main>
  );
}
