import { siteConfig } from "@/data/site";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

/** Anchor of the message form on the contact page. */
export const contactFormId = "contact-form";

/**
 * Where a "plan a call" button points: Paul's calendar when `siteConfig.calendarUrl`
 * is set, otherwise the contact page (or its form, when already on that page).
 */
export function getCalendarHref(locale: Locale, onContactPage = false): string {
  if (siteConfig.calendarUrl) return siteConfig.calendarUrl;
  return onContactPage ? `#${contactFormId}` : localeHref(locale, pagePaths.contact);
}

/** New-tab attributes, only for a real external calendar URL. */
export function calendarLinkProps(): { target?: "_blank"; rel?: string } {
  return siteConfig.calendarUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
