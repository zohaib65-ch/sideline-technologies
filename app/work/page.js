import Image from "next/image";
import Link from "next/link";

import CtaBanner from "@/components/ui/CtaBanner";
import { ArrowRightIcon } from "@/components/ui/icons";
import { caseStudies } from "@/lib/content";

export const metadata = {
  title: "Our Work",
  description:
    "Software that has to survive in the real world. And does. Explore case studies from Sideline Technologies.",
  alternates: { canonical: "/work" },
};

function CaseStudyCard({ project }) {
  const sideClasses =
    project.cardSide === "left"
      ? "left-[4%] md:left-[8%]"
      : "right-[4%] md:right-[8%]";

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
            <h2 className="mb-1 text-sm uppercase text-evergreen md:text-lg">{project.title}</h2>
            <p className="mb-2 text-xs uppercase text-slate-green">{project.category}</p>
            <Link
              href="/get-in-touch"
              className="mt-2 flex items-center gap-1 text-xs font-semibold text-evergreen hover:underline md:text-sm"
            >
              VIEW CASE STUDY
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 md:px-8">
        <section className="pb-8 pt-16 md:pt-24">
          <h1 className="mb-6 max-w-full break-words text-left text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-evergreen sm:text-5xl md:text-7xl lg:text-[140px]">
            Our projects
          </h1>
          <p className="mb-12 max-w-5xl text-lg text-evergreen md:text-xl">
            Software that has to survive in the real world. And does.
          </p>
        </section>
        {caseStudies.map((project) => (
          <CaseStudyCard key={project.title} project={project} />
        ))}
      </div>
      <CtaBanner eyebrow="Need something like this too?" />
    </main>
  );
}
