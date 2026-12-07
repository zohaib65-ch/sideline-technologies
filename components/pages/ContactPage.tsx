import ContactForm from "@/components/sections/ContactForm";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";

export default function ContactPage({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-8 md:py-24">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col items-start">
              <h1 className="text-left text-4xl leading-tight text-forest uppercase md:text-5xl lg:text-6xl">
                {t.title}
              </h1>
            </div>
            <div>
              <h2 className="mb-8 text-lg leading-tight text-forest uppercase md:text-2xl">
                {t.subtitle}
              </h2>
              <ContactForm locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
