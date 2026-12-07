import ValueCard from "@/components/sections/careers/ValueCard";
import { cultureDifferentiators, cultureValues } from "@/data/careers";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function CultureSection({ locale }: { locale: Locale }) {
  const t = ui[locale].careers;
  return (
    <section>
      <h2 className="mb-6 text-center text-2xl font-medium tracking-tight text-forest uppercase xs:text-3xl md:mb-12 md:text-4xl lg:text-[64px] lg:leading-[79px]">
        {t.culture}
      </h2>
      <div className="mx-auto w-full max-w-6xl px-4 pt-14 pb-16 md:px-8 md:pt-20">
        <p className="mb-8 text-base text-forest md:text-lg md:font-medium">{t.heart}</p>
        {/* 6-column grid: first three cards take 2 columns each, the last two take
            3 each, so the five H.E.A.R.T values fill two full rows. */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-6">
          {cultureValues[locale].map((value, index) => (
            <ValueCard
              key={value.title}
              {...value}
              className={index < 3 ? "md:col-span-2" : "md:col-span-3"}
            />
          ))}
        </div>
        <h3 className="mb-6 text-xl font-medium text-forest uppercase md:text-2xl">
          {t.different}
        </h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cultureDifferentiators[locale].map((item) => (
            <ValueCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
