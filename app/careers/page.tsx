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
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        <section className="mb-20 pb-10 pt-16 text-center md:mb-28">
          <h1 className="mb-8 max-w-full break-words text-center text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-forest sm:text-5xl md:text-7xl lg:text-[140px]">
            Join us
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base text-forest md:text-lg md:font-medium">
            Work on software that companies truly rely on. And that you can be proud of.
          </p>
        </section>

        <section className="mb-20 text-center md:mb-28">
          <h2 className="mb-10 text-center text-2xl font-bold uppercase tracking-tight text-forest xs:text-3xl md:mb-12 md:text-4xl lg:text-[64px] lg:leading-[79px]">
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
