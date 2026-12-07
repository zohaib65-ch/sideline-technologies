import Image from "next/image";
import Link from "next/link";

import Testimonials from "@/components/sections/Testimonials";
import { BenefitPoints } from "@/components/sections/BenefitList";
import CtaBanner from "@/components/ui/CtaBanner";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { benefits, featuredProjects } from "@/lib/content";

export const metadata = {
  title: "Software That's Actually Used | Sideline Technologies",
  description:
    "Sideline builds software that works. No hassle, on time, on budget. Web, mobile and custom software by 35+ senior developers.",
  alternates: { canonical: "/" },
};

function Hero() {
  return (
    <section className="relative flex min-h-[60vh] w-full items-center justify-start overflow-hidden bg-mist pb-8 pt-16 sm:min-h-[65vh] md:min-h-[70vh] md:pb-12">
      <div className="pointer-events-none absolute inset-0 -top-16 z-0 h-[120%] w-full select-none">
        <Image
          src="/images/hero-background-vector.svg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-15"
        />
      </div>
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-6xl flex-col items-start px-4 pt-6 text-left md:px-8 md:pt-8 lg:mt-24">
        <h1 className="mb-4 break-words uppercase leading-tight text-ink text-4xl sm:text-5xl md:mb-6 md:text-6xl lg:mb-8 lg:leading-[1.1] lg:text-7xl xl:text-8xl 2xl:text-9xl">
          Software that&apos;s actually used. We make it work.
        </h1>
        <p className="mb-6 max-w-xl text-sm text-ink sm:text-base md:mb-8 md:text-lg">
          Sideline builds software that works. No hassle, on time, on budget.
        </p>
        <Link
          href="/get-in-touch"
          className="inline-block rounded-md bg-ink px-6 py-3 text-base font-semibold text-white transition-colors duration-300 hover:bg-[#1a2f30] sm:px-7 sm:text-lg md:px-8 md:py-4"
        >
          Start your project
        </Link>
      </div>
    </section>
  );
}

function WhatYouGet() {
  return (
    <section className="mx-auto w-full max-w-6xl bg-mist px-4 py-12 md:px-8 md:py-16">
      <h2 className="mb-6 mt-8 break-words text-left text-3xl font-bold uppercase text-forest sm:text-4xl md:mb-8 md:mt-14 md:text-5xl lg:mt-28 lg:text-[64px] lg:leading-[88px]">
        What you get
      </h2>
      <div className="mt-20 flex flex-col gap-16 sm:mt-24 md:mt-32 md:gap-20 lg:mt-40">
        {benefits.map((benefit) => (
          <article key={benefit.number} className="grid grid-cols-1 items-center gap-5 md:grid-cols-2 md:gap-0">
            <div className="flex justify-center overflow-hidden md:justify-start">
              <span
                aria-hidden="true"
                className="block w-full select-none overflow-hidden whitespace-nowrap pt-4 text-center font-normal leading-none tracking-brand text-[rgba(0,30,32,0.2)] md:text-left"
                style={{ fontSize: "clamp(80px, 18vw, 340px)" }}
              >
                {benefit.number}
              </span>
            </div>
            <div className="relative flex min-w-0 flex-col justify-center md:pl-8 lg:pl-12">
              <div className="mb-2 border-t border-gray-300 pt-2" />
              <h3 className="mb-3 break-words text-2xl uppercase text-[#1a2b29] sm:mb-4 sm:text-3xl md:text-4xl lg:text-[48px]">
                {benefit.title}
              </h3>
              <p className="mb-3 break-words text-sm text-gray-900 sm:mb-4 sm:text-base md:text-lg">
                {benefit.description}
              </p>
              <BenefitPoints points={benefit.points} tone="dark" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section className="mx-auto w-full max-w-6xl bg-mist px-4 py-12 md:px-8 md:py-16">
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="mb-4 break-words text-left text-2xl uppercase leading-tight text-[#1a2b29] sm:text-3xl md:mb-0 md:text-4xl lg:text-5xl xl:text-[64px]">
            Explore our work
          </h2>
          <Link
            href="/work"
            className="mx-auto mb-4 mt-4 whitespace-nowrap rounded-full bg-black px-5 py-2 text-base font-semibold text-white transition hover:bg-gray-800 sm:text-lg md:mx-0 md:my-0 md:px-6 md:text-xl"
          >
            See All Work
          </Link>
        </div>
        <p className="mb-6 max-w-2xl text-left text-sm text-gray-700 sm:text-base md:mb-8 md:text-lg lg:mb-12">
          Browse our curated portfolio showcasing a diverse range of projects. From sleek designs to
          innovative solutions, find inspiration that aligns with your vision and business needs.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {featuredProjects.map((project, index) => (
          <article key={project.title} className="flex flex-col overflow-hidden rounded-2xl transition hover:shadow-xl">
            <Link href="/work" className="group block h-full">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={index === 0}
                  className="rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-3 py-3 sm:px-4 sm:py-4">
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 break-words text-left text-lg uppercase leading-tight text-[#1a2b29] sm:text-xl md:text-2xl lg:text-3xl xl:text-[36px]">
                    {project.title}
                  </h3>
                  <p className="text-left text-xs text-gray-700 sm:text-sm">{project.category}</p>
                </div>
                <span className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black text-[#1a2b29] transition group-hover:bg-mint sm:h-12 sm:w-12">
                  <ArrowUpRightIcon className="h-6 w-6 text-black sm:h-8 sm:w-8" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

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
