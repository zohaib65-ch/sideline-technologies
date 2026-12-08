import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ImagePlaceholder from "@/components/sections/detail/ImagePlaceholder";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projectTeasers } from "@/data/cases";
import { ui } from "@/data/ui";
import { localeHref, type Locale } from "@/lib/i18n";
import type { ProjectTeaser, TeaserKey } from "@/types/content";

function TeaserCard({ locale, project }: { locale: Locale; project: ProjectTeaser }) {
  const card = (
    <Card className="h-full gap-4 rounded-2xl border-line-light bg-white pt-0 shadow-none transition-shadow group-hover:shadow-md">
      <ImagePlaceholder label={ui[locale].detail.imageTodo} className="rounded-b-none border-0" />
      <CardHeader className="gap-1">
        <CardTitle className="flex items-center justify-between gap-2 text-xl font-medium text-evergreen">
          <h3>{project.title}</h3>
          {project.href && <ArrowUpRight aria-hidden="true" className="size-5" />}
        </CardTitle>
        <p className="text-xs font-medium tracking-wide text-slate-green uppercase">
          {project.category}
        </p>
      </CardHeader>
      <CardContent className="text-base text-slate-green">{project.description}</CardContent>
    </Card>
  );

  // Projects without their own page yet are shown as a plain card.
  if (!project.href) return card;
  return (
    <Link href={localeHref(locale, project.href)} className="group block h-full rounded-2xl">
      {card}
    </Link>
  );
}

interface ProjectTeasersProps {
  locale: Locale;
  title: string;
  projects: TeaserKey[];
}

export default function ProjectTeasers({ locale, title, projects }: ProjectTeasersProps) {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading title={title} />
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((key) => (
            <li key={key}>
              <TeaserCard locale={locale} project={projectTeasers[locale][key]} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
