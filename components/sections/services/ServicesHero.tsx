import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function ServicesHero({ locale }: { locale: Locale }) {
  const t = ui[locale].services;
  return (
    <section className="w-full bg-mist pt-16 pb-12 md:pt-24 md:pb-16">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h1 className="mb-6 max-w-full text-left text-[28px] leading-[1.05] font-medium tracking-tight break-words text-forest uppercase sm:text-4xl md:text-7xl lg:text-8xl">
          {t.heroTitle}
        </h1>
        <p className="max-w-3xl text-left text-base text-forest md:text-xl">{t.heroText}</p>
      </div>
    </section>
  );
}
