import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { vacancies } from "@/data/careers";
import { siteConfig } from "@/data/site";

export default function VacanciesSection() {
  const mailto = `mailto:${siteConfig.email}`;
  return (
    <section id="current-vacancies" className="mb-20 rounded-2xl px-2 py-20 sm:px-6 lg:px-8">
      <h2 className="mb-4 text-center text-4xl text-forest uppercase md:text-5xl">
        Current vacancies
      </h2>
      <p className="mb-12 text-center text-base text-forest md:text-lg">
        Check out the roles we are currently hiring for!
      </p>
      <div className="mx-auto mb-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {vacancies.map((job, index) => (
          <Card
            key={`${job.title}-${index}`}
            className="min-h-[220px] items-start justify-between gap-0 border-0 p-8 shadow-sm"
          >
            <CardContent className="px-0">
              <div className="mb-2 flex items-center gap-2">
                <h3 className="text-xl font-bold text-forest md:text-2xl">
                  {job.title}{" "}
                  <span aria-hidden="true" className="text-base font-semibold text-teal-soft">
                    .
                  </span>
                </h3>
                <Badge
                  variant="ghost"
                  className={`px-0 text-sm font-semibold ${
                    job.type === "On-Site" ? "text-teal-deep" : "text-slate-green"
                  }`}
                >
                  {job.type}
                </Badge>
              </div>
              <p className="mb-1 text-base text-forest">{job.location}</p>
              <p className="mb-4 text-sm text-forest">{job.date}</p>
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
