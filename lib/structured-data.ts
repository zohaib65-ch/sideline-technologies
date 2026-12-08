/**
 * schema.org JSON-LD builders. Rendered with <JsonLd> so search engines can
 * show rich results (organization details, FAQs, Google Jobs listings).
 */
import { vacancies } from "@/data/careers";
import { faqs } from "@/data/faqs";
import { footerSocialLinks, offices, siteConfig, siteDescription } from "@/data/site";
import { ui } from "@/data/ui";
import { localeHref, localeMeta, pagePaths, type Locale } from "@/lib/i18n";
import type { Faq } from "@/types/content";

const absolute = (path: string): string => new URL(path, siteConfig.url).toString();

/** Only real profile URLs, not placeholders like "#" or bare homepages. */
const profileUrls = footerSocialLinks
  .map((link) => link.href)
  .filter((href) => /^https:\/\/[^/]+\/.+/.test(href));

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: absolute(localeHref(locale, "/")),
    logo: absolute("/favicon-light.png"),
    description: siteDescription[locale],
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: profileUrls,
    address: offices[locale].map((office) => ({
      "@type": "PostalAddress",
      addressLocality: office.city,
      addressCountry: office.country,
    })),
  };
}

export function faqSchema(locale: Locale, items: Faq[] = faqs[locale]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: localeMeta[locale].htmlLang,
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** ISO country codes for the vacancy locations. */
const countryOf: Record<string, string> = { Amsterdam: "NL", Pakistan: "PK" };

export function jobPostingSchemas(locale: Locale) {
  const t = ui[locale].careers;
  return vacancies[locale].map((job) => {
    const country = countryOf[job.location] ?? "NL";
    const posting: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: job.title,
      description: `<p>${t.jobDescription(job.title)}</p>`,
      datePosted: job.datePosted,
      employmentType: "FULL_TIME",
      directApply: false,
      url: absolute(`${localeHref(locale, pagePaths.careers)}#current-vacancies`),
      hiringOrganization: {
        "@type": "Organization",
        name: siteConfig.name,
        sameAs: absolute("/"),
        logo: absolute("/favicon-light.png"),
      },
      jobLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: job.location === "Pakistan" ? "Islamabad" : job.location,
          addressCountry: country,
        },
      },
    };
    if (job.type === "Remote") {
      posting.jobLocationType = "TELECOMMUTE";
      posting.applicantLocationRequirements = { "@type": "Country", name: country };
    }
    return posting;
  });
}
