import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Image from "next/image";
import ShowMoreList from "@/components/sections/detail/ShowMoreList";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projectImages, projectTeasers } from "@/data/cases";
import { localeHref, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { ui } from "@/data/ui";
import type { ProjectTeaser, TeaserKey } from "@/types/content";

function TeaserCard({
  locale,
  project,
  image,
}: {
  locale: Locale;
  project: ProjectTeaser;
  image: string;
}) {
  const card = (
    <Card className="h-full gap-4 rounded-2xl border-line-light bg-white pt-0 shadow-none transition-shadow group-hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-cloud">
        <Image
          src={image}
          alt={`${project.title}: ${project.category}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <CardHeader className="gap-1">
        <CardTitle className="flex items-center justify-between gap-2 text-[clamp(20px,2.4vw,34px)] font-medium text-evergreen">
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
  text?: string;
  /** Optional button under the cards, e.g. "All cases". */
  action?: { label: string; href: string };
  columns?: 2 | 3;
  id?: string;
  /** Show only this many cards, with a button (labelled `title`) that reveals the rest. */
  initialCount?: number;
}

export default function ProjectTeasers({
  locale,
  title,
  projects,
  text,
  action,
  columns = 3,
  id,
  initialCount,
}: ProjectTeasersProps) {
  const gridClass = cn("grid grid-cols-1 gap-6 md:grid-cols-2", columns === 3 && "lg:grid-cols-3");
  const items = projects.map((key) => (
    <li key={key}>
      <TeaserCard
        locale={locale}
        project={projectTeasers[locale][key]}
        image={projectImages[key]}
      />
    </li>
  ));
  return (
    <section id={id} className="w-full scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading title={title} text={text} />
        {initialCount ? (
          <ShowMoreList
            items={items}
            initial={initialCount}
            label={title}
            lessLabel={ui[locale].detail.showLess}
            className={gridClass}
          />
        ) : (
          <ul className={gridClass}>{items}</ul>
        )}
        {action && (
          <Button asChild variant="brand" size="pill" className="mt-10 py-3 text-base">
            <Link href={localeHref(locale, action.href)}>
              {action.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}
