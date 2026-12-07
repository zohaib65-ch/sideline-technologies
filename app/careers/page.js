import Link from "next/link";

import FaqSection from "@/components/sections/FaqSection";
import OfficeList from "@/components/sections/OfficeList";
import StatsGrid from "@/components/sections/StatsGrid";
import { careerStats, cultureDifferentiators, cultureValues, vacancies } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Careers",
  description:
    "Work on software that companies truly rely on. And that you can be proud of. See current vacancies at Sideline Technologies.",
  alternates: { canonical: "/careers" },
};

function ValueCard({ title, description }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h4 className="mb-2 text-lg font-bold text-forest">{title}</h4>
      <p className="text-base text-forest">{description}</p>
    </div>
  );
}

function CultureSection() {
  return (
    <section className="mb-20 md:mb-28">
      <h2 className="mb-10 text-center text-2xl font-bold uppercase tracking-tight text-forest xs:text-3xl md:mb-12 md:text-4xl lg:text-[64px] lg:leading-[79px]">
        Our culture
      </h2>
      <div className="mx-auto mb-12 max-w-4xl text-center">
        <p className="mb-8 text-base text-forest md:text-lg md:font-medium">
          We work with people who have H.E.A.R.T:
        </p>
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cultureValues.map((value) => (
            <ValueCard key={value.title} {...value} />
          ))}
        </div>
        <h3 className="mb-6 text-xl font-bold uppercase text-forest md:text-2xl">
          Why we&apos;re different
        </h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cultureDifferentiators.map((item) => (
            <ValueCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VacanciesSection() {
  const mailto = `mailto:${siteConfig.email}`;
  return (
    <section id="current-vacancies" className="mb-20 rounded-2xl px-2 py-20 sm:px-6 lg:px-8">
      <h2 className="mb-4 text-center text-4xl uppercase text-forest md:text-5xl">
        Current vacancies
      </h2>
      <p className="mb-12 text-center text-base text-forest md:text-lg">
        Check out the roles we are currently hiring for!
      </p>
      <div className="mx-auto mb-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {vacancies.map((job, index) => (
          <article
            key={`${job.title}-${index}`}
            className="flex min-h-[220px] flex-col items-start justify-between rounded-xl bg-white p-8 shadow-sm"
          >
            <div>
              <div className="mb-2 flex items-center gap-2">
                <h3 className="text-xl font-bold text-forest md:text-2xl">
                  {job.title} <span className="text-base font-semibold text-teal-soft">.</span>
                </h3>
                <span
                  className={`text-sm font-semibold ${
                    job.type === "On-Site" ? "text-teal-deep" : "text-teal-soft"
                  }`}
                >
                  {job.type}
                </span>
              </div>
              <p className="mb-1 text-base text-forest">{job.location}</p>
              <p className="mb-4 text-sm text-forest">{job.date}</p>
            </div>
            <a
              href={`${mailto}?subject=${encodeURIComponent(`Application: ${job.title} (${job.location})`)}`}
              className="mt-auto w-full rounded-full bg-forest py-2 text-center text-base font-semibold text-white transition hover:bg-[#0d2323]"
            >
              Apply
            </a>
          </article>
        ))}
      </div>
      <div className="flex justify-center">
        <Link
          href="/get-in-touch"
          className="rounded-full border border-forest bg-white px-8 py-2 text-base font-semibold text-forest transition hover:bg-mint"
        >
          See All Jobs
        </Link>
      </div>
    </section>
  );
}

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
