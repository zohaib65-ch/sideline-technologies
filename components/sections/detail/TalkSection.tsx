import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ui } from "@/data/ui";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

interface TalkSectionProps {
  locale: Locale;
  /** Page-specific intro; defaults to the shared text. */
  text?: string;
  note?: string;
}

/** "Rather talk right away?" block that closes every detail page. */
export default function TalkSection({ locale, text, note }: TalkSectionProps) {
  const t = ui[locale].detail;
  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="rounded-3xl bg-white p-8 md:p-12">
          <h2 className="mb-4 text-3xl font-medium tracking-tight text-evergreen uppercase md:text-5xl">
            {t.talkTitle}
          </h2>
          <p className="mb-8 max-w-3xl text-base text-slate-green md:text-lg">
            {text ?? t.talkText}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Points at the contact page until the calendar link is supplied. */}
            <Button asChild variant="brand" size="pill" className="py-3 text-base">
              <Link href={localeHref(locale, pagePaths.contact)}>
                <CalendarDays aria-hidden="true" />
                {t.talkButton}
              </Link>
            </Button>
            <a
              href={t.phoneHref}
              className="inline-flex items-center gap-2 text-base font-medium text-evergreen hover:underline"
            >
              <Phone aria-hidden="true" className="size-4" />
              {t.orCall} {t.phone}
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-green">{t.calendarTodo}</p>
          {note && <p className="mt-2 text-sm text-slate-green">{note}</p>}
        </div>
      </div>
    </section>
  );
}
