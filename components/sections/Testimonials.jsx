"use client";

import { useState } from "react";

import { StarIcon } from "@/components/ui/icons";
import { testimonials } from "@/lib/content";

function Avatar({ name }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-4 border-white bg-gray-200 text-2xl font-bold text-gray-400 shadow-md sm:h-[80px] sm:w-[80px] md:h-[90px] md:w-[90px]"
    >
      {name.charAt(0)}
    </span>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = testimonials[index];

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8">
      <div className="mb-12 flex w-full flex-col items-center md:flex-row md:items-baseline md:justify-between">
        <h2 className="mb-4 mt-8 text-center text-2xl uppercase text-forest sm:text-3xl md:mb-0 md:mt-14 md:text-left md:text-4xl lg:mt-24 lg:text-5xl">
          What clients say
        </h2>
        <div className="flex flex-row gap-4">
          <button
            type="button"
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
            aria-label="Previous review"
            className="flex h-12 w-12 items-center justify-center rounded-full border bg-white text-black transition enabled:border-black enabled:hover:bg-mint disabled:border-gray-300 disabled:text-gray-400 sm:h-14 sm:w-14"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setIndex(index + 1)}
            disabled={index === testimonials.length - 1}
            aria-label="Next review"
            className="flex h-12 w-12 items-center justify-center rounded-full border bg-white text-black transition enabled:border-black enabled:hover:bg-mint disabled:border-gray-300 disabled:text-gray-400 sm:h-14 sm:w-14"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex w-full flex-col items-center transition-all duration-500 ease-in-out">
        <div className="mb-4 flex flex-col items-center">
          <div className="relative mb-2 flex items-center justify-center">
            <Avatar name={review.name} />
            <span className="absolute bottom-1 right-1 rounded-full border border-gray-200 bg-white p-1">
              <svg width="16" height="16" fill="none" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="10" fill="#2563eb" />
                <path d="M6 10.5l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <div className="text-center">
            <p className="text-base font-bold text-[#1a2b29] sm:text-lg">{review.name}</p>
            <p className="mb-1 text-xs text-gray-500">{review.role}</p>
            <div className="mb-2 flex flex-row justify-center" aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: review.rating }, (_, star) => (
                <StarIcon key={star} className="h-4 w-4 text-yellow-400 sm:h-5 sm:w-5" />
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
            <p className="text-xs text-gray-500">{review.role}</p>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
