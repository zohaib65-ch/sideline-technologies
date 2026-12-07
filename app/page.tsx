import type { Metadata } from "next";
import Image from "next/image";

import CtaBanner from "@/components/sections/CtaBanner";
import FeaturedWork from "@/components/sections/home/FeaturedWork";
import Hero from "@/components/sections/home/Hero";
import WhatYouGet from "@/components/sections/home/WhatYouGet";
import Testimonials from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "Software That's Actually Used | Sideline Technologies",
  description:
    "Sideline builds software that works. No hassle, on time, on budget. Web, mobile and custom software by 35+ senior developers.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <Image
        src="/images/background.png"
        alt=""
        fill
        className="pointer-events-none select-none object-cover object-center opacity-15"
        aria-hidden="true"
      />
      <div className="relative z-10 bg-mist">
        <Hero />
        <WhatYouGet />
        <FeaturedWork />
        <Testimonials />
        <CtaBanner eyebrow="Let's get started" />
      </div>
    </main>
  );
}
