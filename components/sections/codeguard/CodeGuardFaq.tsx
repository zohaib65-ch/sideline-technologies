import { codeguardContent } from "@/data/codeguard";
import type { Locale } from "@/lib/i18n";

/** Open two-column question list, as in the reference design. */
export default function CodeGuardFaq({ locale }: { locale: Locale }) {
  const { faqTitle, faqs } = codeguardContent[locale];
  return (
    <section className="w-full pb-16 md:pb-28">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h2 className="text-2xl font-medium tracking-tight text-evergreen uppercase sm:text-4xl md:text-6xl">
          {faqTitle}
        </h2>
        <dl className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-t border-line pt-5">
              <dt className="mb-2 text-base font-medium tracking-wide text-evergreen uppercase md:text-lg">
                {faq.question}
              </dt>
              <dd className="text-base text-slate-green">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
