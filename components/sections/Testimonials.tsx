"use client";

import { useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { testimonials } from "@/data/testimonials";

function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-4 border-white bg-gray-200 text-2xl font-bold text-gray-400 shadow-md sm:h-[80px] sm:w-[80px] md:h-[90px] md:w-[90px]"
    >
      {name.charAt(0)}
    </span>
  );
}

// Shadcn outline button tuned to the round carousel controls; keeps the
// greyed-out look for disabled state instead of the default opacity fade.
const navButtonClass =
  "size-12 rounded-full border bg-white text-black shadow-none enabled:border-black enabled:hover:bg-mint disabled:border-gray-300 disabled:text-gray-400 disabled:opacity-100 sm:size-14";

export default function Testimonials() {
  const [index, setIndex] = useState<number>(0);
  const review = testimonials[index];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8">
      <div className="mb-12 flex w-full flex-col items-center md:flex-row md:items-baseline md:justify-between">
        <h2 className="mt-8 mb-4 text-center text-2xl text-forest uppercase sm:text-3xl md:mt-14 md:mb-0 md:text-left md:text-4xl lg:mt-24 lg:text-5xl">
          What clients say
        </h2>
        <div className="flex flex-row gap-4">
          <Button
            variant="outline"
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
            aria-label="Previous review"
            className={navButtonClass}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setIndex(index + 1)}
            disabled={index === testimonials.length - 1}
            aria-label="Next review"
            className={navButtonClass}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </Button>
        </div>
      </div>

      <div className="flex w-full flex-col items-center transition-all duration-500 ease-in-out">
        <div className="mb-4 flex flex-col items-center">
          <div className="relative mb-2 flex items-center justify-center">
            <Avatar name={review.name} />
            <span className="absolute right-1 bottom-1 rounded-full border border-gray-200 bg-white p-1">
              <BadgeCheck aria-hidden="true" className="size-4 fill-[#2563eb] text-white" />
            </span>
          </div>
          <div className="text-center">
            <p className="text-base font-bold text-[#1a2b29] sm:text-lg">{review.name}</p>
            <p className="mb-1 text-xs text-gray-600">{review.role}</p>
            <div
              className="mb-2 flex flex-row justify-center"
              role="img"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {Array.from({ length: review.rating }, (_, star) => (
                <Star
                  key={star}
                  aria-hidden="true"
                  className="h-4 w-4 fill-current text-yellow-400 sm:h-5 sm:w-5"
                />
              ))}
            </div>
          </div>
        </div>

        <blockquote className="flex min-h-[280px] w-full max-w-xs flex-col justify-between rounded-xl bg-white p-5 shadow md:max-w-sm md:p-6">
          <p className="flex flex-1 items-center justify-center text-center text-sm leading-relaxed text-gray-800 sm:text-base">
            &ldquo;{review.text}&rdquo;
          </p>
          <footer className="mt-auto w-full pt-4 text-center">
            <p className="text-sm font-semibold text-[#1a2b29]">{review.name}</p>
            <p className="text-xs text-gray-600">{review.role}</p>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
