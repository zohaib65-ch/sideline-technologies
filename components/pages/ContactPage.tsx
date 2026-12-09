import PageSchemas from "@/components/PageSchemas";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import type React from "react";

import ContactForm from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/button";
import { offices, phoneDisplay, siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import { calendarLinkProps, contactFormId, getCalendarHref } from "@/lib/calendar";
import type { Locale } from "@/lib/i18n";

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 py-4">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-slate-green" />
      <div className="flex flex-col gap-1">
        <dt className="text-xs font-semibold tracking-wide text-slate-green uppercase">{label}</dt>
        <dd className="text-base text-forest">{children}</dd>
      </div>
    </div>
  );
}

export default function ContactPage({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  const office = offices[locale][0];
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <PageSchemas page="contact" locale={locale} />
      <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="mb-4 text-left text-[28px] leading-tight text-forest uppercase sm:text-4xl md:text-5xl lg:text-6xl">
                {t.title}
              </h1>
              <p className="max-w-lg text-lg text-forest">{t.subtitle}</p>
            </div>

            <div className="rounded-2xl bg-abyss p-6 text-mint md:p-8">
              <h2 className="mb-2 text-xl font-medium text-white md:text-2xl">{t.callTitle}</h2>
              <p className="mb-6 text-base">{t.callText}</p>
              <Button
                asChild
                size="pill"
                className="rounded-full bg-white py-3 text-base text-evergreen hover:bg-mint"
              >
                <a href={getCalendarHref(locale, true)} {...calendarLinkProps()}>
                  <CalendarDays aria-hidden="true" />
                  {t.callButton}
                </a>
              </Button>
            </div>

            <dl className="divide-y divide-line rounded-2xl bg-white px-6">
              <DetailRow icon={Phone} label={t.phoneLabel}>
                <a href={siteConfig.phoneHref} className="hover:underline">
                  {phoneDisplay[locale]}
                </a>
              </DetailRow>
              <DetailRow icon={Mail} label={t.emailLabel}>
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">
                  {siteConfig.email}
                </a>
              </DetailRow>
              <DetailRow icon={MapPin} label={t.addressLabel}>
                <address className="flex flex-col not-italic">
                  {office.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </DetailRow>
            </dl>
          </div>

          <div id={contactFormId} className="scroll-mt-24 rounded-2xl bg-white p-6 md:p-10">
            <h2 className="mb-8 text-lg leading-tight text-forest uppercase md:text-2xl">
              {t.formTitle}
            </h2>
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </main>
  );
}
