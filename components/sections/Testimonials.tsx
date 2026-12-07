"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { FaStar } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { testimonials as allTestimonials } from "@/data/testimonials";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import type { Testimonial } from "@/types/content";

function Avatar() {
  return (
    <span
      aria-hidden="true"
      className="block size-[90px] overflow-hidden rounded-full bg-linear-to-br from-mint to-seafoam shadow-md ring-4 ring-white"
    >
      <svg viewBox="0 0 90 90" className="size-full">
        <circle cx="45" cy="36" r="15" className="fill-slate-green/70" />
        <path d="M17 90c0-17 12.5-28 28-28s28 11 28 28z" className="fill-slate-green/70" />
      </svg>
    </span>
  );
}

/** How many reviews fit side by side: 1 on phones, 2 on tablets, 3 on desktop. */
function usePerView(): number {
  const [perView, setPerView] = useState<number>(1);
  useEffect(() => {
    const update = () =>
      setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return perView;
}

function ReviewCard({ review, starsLabel }: { review: Testimonial; starsLabel: string }) {
  return (
    <div className="flex h-full flex-col items-center">
      <div className="relative mb-3">
        <Avatar />
        <span className="absolute -right-0.5 bottom-0.5 rounded-full bg-white p-0.5 shadow-sm">
          <BadgeCheck aria-hidden="true" className="size-5 fill-star text-white" />
        </span>
      </div>
      <p className="text-lg font-bold tracking-wide text-ink-soft">{review.name}</p>
      <p className="mb-1 text-sm tracking-wide text-gray-600">{review.role}</p>
      <div className="mb-6 flex items-center gap-2" role="img" aria-label={starsLabel}>
        <span className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, star) => (
            <FaStar
              key={star}
              aria-hidden="true"
              className={star < review.rating ? "size-4 text-amber-400" : "size-4 text-gray-300"}
            />
          ))}
        </span>
        <span aria-hidden="true" className="text-sm font-semibold text-ink-soft">
          {review.rating.toFixed(1)}
        </span>
      </div>

      <blockquote className="flex w-full flex-1 flex-col justify-between rounded-xl bg-white p-6 shadow-sm md:p-8">
        <p className="flex flex-1 items-center justify-center py-6 text-center text-base leading-relaxed tracking-wide text-gray-800">
          &ldquo;{review.text}&rdquo;
        </p>
        <footer className="mt-auto w-full pt-4 text-center">
          <p className="text-sm font-semibold tracking-wide text-ink-soft">{review.name}</p>
          <p className="text-xs tracking-wide text-gray-600">{review.role}</p>
        </footer>
      </blockquote>
    </div>
  );
}

// Shadcn outline button tuned to the round carousel controls; keeps the
// greyed-out look for disabled state instead of the default opacity fade.
const navButtonClass =
  "size-12 rounded-full border bg-white text-black shadow-none enabled:border-black enabled:hover:bg-mint disabled:border-gray-300 disabled:text-gray-400 disabled:opacity-100 sm:size-14";

export default function Testimonials({ locale }: { locale: Locale }) {
  const t = ui[locale].testimonials;
  const testimonials = allTestimonials[locale];
  const perView = usePerView();
  const maxIndex = Math.max(0, testimonials.length - perView);
  const [rawIndex, setIndex] = useState<number>(0);
  const index = Math.min(rawIndex, maxIndex);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8">
      <div className="mb-12 flex w-full flex-col items-center md:flex-row md:items-baseline md:justify-between">
        <h2 className="my-4 text-center text-2xl text-forest uppercase sm:text-3xl md:mt-14 md:mb-0 md:text-left md:text-4xl lg:mt-24 lg:text-5xl">
          {t.title}
        </h2>
        <div className="flex flex-row gap-4">
          <Button
            variant="outline"
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
            aria-label={t.previous}
            className={navButtonClass}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setIndex(index + 1)}
            disabled={index >= maxIndex}
            aria-label={t.next}
            className={navButtonClass}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </Button>
        </div>
      </div>

      {/* Sliding track: each step moves by exactly one review. */}
      <div className="overflow-hidden pt-2 pb-4">
        <ul
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {testimonials.map((review, i) => (
            <li
              key={`${review.name}-${i}`}
              aria-hidden={i < index || i >= index + perView}
              className="shrink-0 grow-0 basis-full px-4 md:basis-1/2 lg:basis-1/3"
            >
              <ReviewCard review={review} starsLabel={t.stars(review.rating)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
