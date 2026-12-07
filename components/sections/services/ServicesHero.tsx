import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function ServicesHero({ locale }: { locale: Locale }) {
  const t = ui[locale].services;
  return (
    <section className="w-full bg-mist pt-16 pb-6 md:pt-20 md:pb-8">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h1 className="mb-2 max-w-full text-left text-4xl leading-[1.05] font-medium tracking-tight break-words text-forest uppercase sm:text-6xl md:mb-3 md:text-7xl lg:text-[140px] xl:text-[160px]">
          {t.heroTitle}
        </h1>
        <p className="mb-6 max-w-4xl text-left text-base tracking-tight text-forest sm:text-lg md:mb-8 md:text-2xl">
          {t.heroText}
        </p>
      </div>
    </section>
  );
}
