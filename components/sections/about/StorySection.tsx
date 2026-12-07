import type React from "react";

import { storySections, workPrinciples } from "@/data/about";

interface StoryRowProps {
  title: string;
  children: React.ReactNode;
}

function StoryRow({ title, children }: StoryRowProps) {
  return (
    <div className="flex flex-col gap-8 md:gap-10 lg:flex-row lg:items-start">
      <div className="w-full lg:w-1/2">
        <h3 className="text-left text-3xl leading-tight text-white uppercase lg:text-4xl">
          {title}
        </h3>
      </div>
      <div className="w-full lg:w-1/2">{children}</div>
    </div>
  );
}

export default function StorySection() {
  return (
    <section className="w-full bg-forest py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-8">
        {storySections.map((section, index) => (
          <div key={section.title} className="contents">
            {index > 0 && <div className="my-10 border-t border-white/20" />}
            <StoryRow title={section.title}>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-prose text-justify text-base leading-relaxed text-white/90 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </StoryRow>
          </div>
        ))}

        <div className="my-10 border-t border-white/20" />

        <StoryRow title="HOW WE WORK">
          <p className="mb-6 max-w-prose text-justify text-base leading-relaxed text-white/90 md:text-lg">
            Every line of code is written by someone who has done it before. We believe in quality,
            but not in perfection that never gets finished.
          </p>
          <dl className="flex flex-col gap-4">
            {workPrinciples.map((principle) => (
              <div key={principle.title}>
                <dt className="mb-1 font-medium text-white uppercase">{principle.title}</dt>
                <dd className="max-w-prose text-base leading-relaxed text-white/90 md:text-lg">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>
        </StoryRow>
      </div>
    </section>
  );
}
