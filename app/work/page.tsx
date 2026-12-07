import type { Metadata } from "next";

import CaseStudyCard from "@/components/sections/work/CaseStudyCard";
import CtaBanner from "@/components/sections/CtaBanner";
import { caseStudies } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Software that has to survive in the real world. And does. Explore case studies from Sideline Technologies.",
  alternates: { canonical: "/work" },
};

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
