import { BenefitPoints } from "@/components/sections/BenefitList";
import { benefits } from "@/data/benefits";

export default function WhatYouGet() {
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
