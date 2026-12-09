import Link from "next/link";
import { ArrowUpRight, CalendarDays, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { calendarLinkProps, getCalendarHref } from "@/lib/calendar";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

interface TalkSectionProps {
  locale: Locale;
  /** Page-specific heading; defaults to "Rather talk right away?". */
  title?: string;
  /** Page-specific intro; defaults to the shared text. */
  text?: string;
  note?: string;
  /** Also offer the free scan next to the calendar button. */
  showScan?: boolean;
  id?: string;
}

/** Book-a-call block: calendar button, phone number and optionally the free scan. */
export default function TalkSection({ locale, title, text, note, showScan, id }: TalkSectionProps) {
  const t = ui[locale].detail;
  return (
    <section id={id} className="w-full scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="rounded-3xl bg-white p-8 md:p-12">
          <h2 className="mb-4 text-2xl font-medium tracking-tight text-evergreen uppercase sm:text-3xl">
            {title ?? t.talkTitle}
          </h2>
          <p className="mb-8 max-w-3xl text-sm text-slate-green sm:text-base">
            {text ?? t.talkText}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild variant="brand" size="pill" className="py-3 text-base">
              <a href={getCalendarHref(locale)} {...calendarLinkProps()}>
                <CalendarDays aria-hidden="true" />
                {t.talkButton}
              </a>
            </Button>
            {showScan && (
              <Button asChild variant="brand-outline" size="pill" className="py-3 text-base">
                <Link href={localeHref(locale, pagePaths.scan)}>
                  {t.scanButton}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            )}
            <a
              href={t.phoneHref}
              className="inline-flex items-center gap-2 text-base font-medium text-evergreen hover:underline"
            >
              <Phone aria-hidden="true" className="size-4" />
              {t.orCall} {t.phone}
            </a>
          </div>
          {note && <p className="mt-4 text-sm text-slate-green">{note}</p>}
        </div>
      </div>
    </section>
  );
}
