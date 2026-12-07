"use client";

import { useState } from "react";

import { ChevronDownIcon } from "@/components/ui/icons";
import { faqs } from "@/lib/content";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <h2 className="mb-10 mt-8 text-left text-3xl font-extrabold text-evergreen sm:text-4xl md:mb-14 md:text-5xl lg:mb-24 lg:mt-24 lg:text-6xl">
          FAQS
        </h2>
        <div className="overflow-hidden rounded-xl bg-white/90 shadow-md">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-gray-200 bg-white last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className={`flex w-full items-center justify-between px-4 py-4 text-left text-sm font-bold text-evergreen transition focus:outline-none sm:px-5 sm:text-base md:px-6 md:py-5 md:text-lg ${
                    isOpen ? "bg-white" : "bg-[#f7f8fa]"
                  }`}
                >
                  <span>{faq.question}</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="px-4 pb-4 pt-1 text-sm font-normal text-slate-green sm:px-5 sm:pb-5 sm:text-base md:px-6 md:pb-6 md:text-lg"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
