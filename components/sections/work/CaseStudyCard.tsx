import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";
import type { CaseStudy } from "@/types/content";

interface CaseStudyCardProps {
  locale: Locale;
  project: CaseStudy;
}

export default function CaseStudyCard({ locale, project }: CaseStudyCardProps) {
  const sideClasses =
    project.cardSide === "left" ? "left-[4%] md:left-[8%]" : "right-[4%] md:right-[8%]";

  return (
    <section className="mb-12 flex w-full flex-col items-center overflow-hidden rounded-2xl">
      <div className="relative mx-auto w-full max-w-6xl overflow-x-hidden px-4 md:px-8">
        <div className="relative ml-0 md:-ml-8 lg:-ml-12">
          <Image
            src={project.image}
            alt={project.alt}
            width={1200}
            height={783}
            className="h-auto w-full rounded-[25px] object-cover"
          />
          <div
            className={`absolute top-[60%] z-[3] flex h-[80px] w-[180px] flex-col justify-center rounded-2xl bg-white/90 px-2 py-2 shadow-lg md:top-[54%] md:h-[120px] md:w-[320px] md:px-6 md:py-4 ${sideClasses}`}
          >
            <h2 className="mb-1 text-sm text-evergreen uppercase md:text-lg">{project.title}</h2>
            <p className="mb-2 text-xs text-slate-green uppercase">{project.category}</p>
            <Link
              href={localeHref(locale, pagePaths.contact)}
              className="mt-2 flex items-center gap-1 text-xs font-semibold text-evergreen hover:underline md:text-sm"
            >
              {ui[locale].work.viewCaseStudy}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
