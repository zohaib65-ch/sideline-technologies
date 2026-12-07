import CtaBanner from "@/components/sections/CtaBanner";
import FeaturedWork from "@/components/sections/home/FeaturedWork";
import Hero from "@/components/sections/home/Hero";
import WhatYouGet from "@/components/sections/home/WhatYouGet";
import Testimonials from "@/components/sections/Testimonials";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      <div className="relative z-10 bg-mist">
        <Hero locale={locale} />
        <WhatYouGet locale={locale} />
        <FeaturedWork locale={locale} />
        <Testimonials locale={locale} />
        <CtaBanner locale={locale} />
      </div>
    </main>
  );
}
