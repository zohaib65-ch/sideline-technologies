import type React from "react";

import PointList from "@/components/sections/detail/PointList";
import { aboutContent } from "@/data/about";
import type { Locale } from "@/lib/i18n";

interface StoryRowProps {
  eyebrow?: string;
  title: string;
  /** Intro under the heading, in the left column. */
  intro?: React.ReactNode;
  children: React.ReactNode;
}

function StoryRow({ eyebrow, title, intro, children }: StoryRowProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-2">
      <div>
        {eyebrow && (
          <p className="mb-3 text-sm font-medium tracking-wide text-sage uppercase">{eyebrow}</p>
        )}
        <h2 className="text-2xl leading-tight font-medium tracking-tight text-white uppercase sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {intro}
      </div>
      <div className="flex flex-col gap-6">{children}</div>
    </div>
  );
}

/** Dark band with how The Hague and Islamabad work together. */
export default function StorySection({ locale }: { locale: Locale }) {
  const { together } = aboutContent[locale];
  return (
    <section className="w-full bg-forest py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 md:px-8">
        <StoryRow
          eyebrow={together.eyebrow}
          title={together.title}
          intro={
            <p className="mt-6 max-w-prose text-base leading-relaxed text-white/90 md:text-lg">
              {together.text}
            </p>
          }
        >
          <PointList items={together.points} tone="dark" />
        </StoryRow>
      </div>
    </section>
  );
}
