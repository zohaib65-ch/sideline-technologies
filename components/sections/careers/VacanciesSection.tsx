import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { vacancies } from "@/data/careers";
import { siteConfig } from "@/data/site";

export default function VacanciesSection() {
  const mailto = `mailto:${siteConfig.email}`;
  return (
    <section id="current-vacancies" className="mx-auto w-full max-w-6xl px-4 py-20 md:px-8">
      <h2 className="mb-4 text-center text-4xl text-forest uppercase md:text-5xl">
        Current vacancies
      </h2>
      <p className="mb-12 text-center text-base text-forest md:text-lg">
        Check out the roles we are currently hiring for!
      </p>
      <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {vacancies.map((job, index) => (
          <Card
            key={`${job.title}-${index}`}
            className="min-h-[220px] items-start justify-between gap-0 border-0 p-8 shadow-sm"
          >
            <CardContent className="w-full px-0">
              <span
                className={`mb-3 inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold ${
                  job.type === "On-Site" ? "text-teal-deep" : "text-slate-green"
                }`}
              >
                {job.type}
              </span>
              <h3 className="text-lg font-medium text-forest md:text-xl">{job.title}</h3>
              <p className="my-4 flex items-baseline justify-between gap-4 text-base text-forest">
                <span>{job.location}</span>
                <span className="shrink-0 text-sm">{job.date}</span>
              </p>
            </CardContent>
            <CardFooter className="mt-auto w-full px-0">
              <Button asChild variant="forest" className="h-auto w-full py-2 text-base">
                <a
                  href={`${mailto}?subject=${encodeURIComponent(`Application: ${job.title} (${job.location})`)}`}
                >
                  Apply
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="flex justify-center">
        <Button asChild variant="brand-outline" size="pill" className="px-8 text-base">
          <Link href="/get-in-touch">See All Jobs</Link>
        </Button>
      </div>
    </section>
  );
}
