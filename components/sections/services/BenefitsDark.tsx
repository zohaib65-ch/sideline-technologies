import { BenefitPoints } from "@/components/sections/BenefitList";
import { benefits } from "@/data/benefits";
import type { Locale } from "@/lib/i18n";

export default function BenefitsDark({ locale }: { locale: Locale }) {
  return (
    <section className="w-full bg-abyss py-6 md:py-10 lg:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="mb-3 w-full border-t border-line-dark" />
        <div className="grid w-full grid-cols-1 gap-x-4 gap-y-6 pt-4 md:grid-cols-2 md:gap-x-12 md:gap-y-12 md:pt-8 lg:gap-x-16 lg:pt-12">
          {benefits[locale].map((benefit, index) => (
            <div key={benefit.number} className="contents">
              {index === 2 && (
                <div className="col-span-full my-6 w-full border-t border-line-dark md:my-8" />
              )}
              <article className="flex w-full flex-col gap-2 pb-10 md:gap-4 md:pb-0">
                <h2 className="mb-1 text-base leading-tight tracking-tight break-words text-white uppercase sm:text-xl md:mb-2 md:text-3xl lg:text-4xl">
                  {benefit.title}
                </h2>
                <p className="mb-2 text-sm leading-relaxed break-words text-mint sm:text-base md:mb-4 md:text-lg">
                  {benefit.description}
                </p>
                <BenefitPoints points={benefit.points} tone="light" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
