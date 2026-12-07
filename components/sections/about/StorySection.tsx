import type React from "react";

import { storySections, workPrinciples } from "@/data/about";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

interface StoryRowProps {
  title: string;
  children: React.ReactNode;
}

function StoryRow({ title, children }: StoryRowProps) {
  return (
    <div className="flex flex-col gap-8 md:gap-10 lg:flex-row lg:items-start">
      <div className="w-full lg:w-1/2">
        <h2 className="text-left text-3xl leading-tight text-white uppercase lg:text-4xl">
          {title}
        </h2>
      </div>
      <div className="w-full lg:w-1/2">{children}</div>
    </div>
  );
}

export default function StorySection({ locale }: { locale: Locale }) {
  const t = ui[locale].about;
  return (
    <section className="w-full bg-forest py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-8">
        {storySections[locale].map((section, index) => (
          <div key={section.title} className="contents">
            {index > 0 && <div className="my-10 border-t border-white/20" />}
            <StoryRow title={section.title}>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-prose text-left text-base leading-relaxed text-white/90 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </StoryRow>
          </div>
        ))}

        <div className="my-10 border-t border-white/20" />

        <StoryRow title={t.howWeWork}>
          <p className="mb-6 max-w-prose text-left text-base leading-relaxed text-white/90 md:text-lg">
            {t.howWeWorkText}
          </p>
          <dl className="flex flex-col gap-4">
            {workPrinciples[locale].map((principle) => (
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
