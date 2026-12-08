"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import type { Faq } from "@/types/content";

interface FaqSectionProps {
  locale: Locale;
  /** Page-specific questions; defaults to the general FAQs. */
  items?: Faq[];
  title?: string;
}

export default function FaqSection({ locale, items, title }: FaqSectionProps) {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h2 className="my-10 text-left text-3xl font-medium text-evergreen md:text-5xl lg:text-6xl">
          {title ?? ui[locale].faq.title}
        </h2>
        <Accordion
          type="single"
          collapsible
          defaultValue="faq-0"
          className="overflow-hidden rounded-xl bg-white/90 shadow-md"
        >
          {(items ?? faqs[locale]).map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="border-gray-200 bg-white"
            >
              <AccordionTrigger className="items-center rounded-none bg-cloud px-4 py-4 text-sm font-bold text-evergreen hover:no-underline focus-visible:ring-0 data-[state=open]:bg-white sm:px-5 sm:text-base md:px-6 md:py-5 md:text-lg [&>svg]:size-5 [&>svg]:translate-y-0 [&>svg]:text-evergreen">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 pt-1 pb-4 text-sm font-normal text-slate-green sm:px-5 sm:pb-5 sm:text-base md:px-6 md:pb-6 md:text-lg">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
