/**
 * schema.org JSON-LD builders. Rendered with <JsonLd> so search engines can
 * show rich results (organization details, FAQs, Google Jobs listings).
 */
import { vacancies } from "@/data/careers";
import { faqs } from "@/data/faqs";
import { footerSocialLinks, offices, siteConfig, siteDescription } from "@/data/site";
import { pageSeo, ui } from "@/data/ui";
import { localeHref, localeMeta, pagePaths, type Locale, type PageKey } from "@/lib/i18n";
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
    "@id": absolute("/#organization"),
    name: siteConfig.name,
    legalName: siteConfig.name,
    vatID: siteConfig.vat,
    identifier: { "@type": "PropertyValue", propertyID: "KvK", value: siteConfig.kvk },
    url: absolute(localeHref(locale, "/")),
    logo: absolute("/favicon-light.png"),
    description: siteDescription[locale],
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: profileUrls,
    address: offices[locale].map((office) => ({
      "@type": "PostalAddress",
      ...(office.street && { streetAddress: office.street }),
      ...(office.postalCode && { postalCode: office.postalCode }),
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

/** Parent page for the breadcrumb trail; pages not listed hang directly under home. */
const parentOf: Partial<Record<PageKey, PageKey>> = {
  serviceBuild: "services",
  serviceReplace: "services",
  serviceTeam: "services",
  caseFroy: "work",
  caseEcostyle: "work",
  caseHockeyfood: "work",
  caseLisa: "work",
  caseTennisfood: "work",
  caseVandaglas: "work",
  scan: "codeguard",
};

const pageUrl = (page: PageKey, locale: Locale) => absolute(localeHref(locale, pagePaths[page]));

/** Pages from home down to `page`, e.g. ["home", "services", "serviceBuild"]. */
export function breadcrumbTrail(page: PageKey): PageKey[] {
  const trail: PageKey[] = [page];
  for (let p = parentOf[page]; p; p = parentOf[p]) trail.unshift(p);
  if (page !== "home") trail.unshift("home");
  return trail;
}

export function breadcrumbSchema(page: PageKey, locale: Locale) {
  const trail = breadcrumbTrail(page);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((key, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pageSeo[locale][key].crumb,
      item: pageUrl(key, locale),
    })),
  };
}

const provider = () => ({ "@id": absolute("/#organization") });

export function serviceSchema(page: PageKey, locale: Locale) {
  const { crumb, description } = pageSeo[locale][page];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: crumb,
    description,
    url: pageUrl(page, locale),
    inLanguage: localeMeta[locale].htmlLang,
    provider: provider(),
    areaServed: { "@type": "Country", name: "NL" },
  };
}

export function caseSchema(page: PageKey, locale: Locale) {
  const { crumb, description } = pageSeo[locale][page];
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: crumb,
    headline: pageSeo[locale][page].title,
    description,
    url: pageUrl(page, locale),
    inLanguage: localeMeta[locale].htmlLang,
    creator: provider(),
  };
}

const servicePages: PageKey[] = ["codeguard", "serviceBuild", "serviceReplace", "serviceTeam"];
const casePages: PageKey[] = [
  "caseFroy",
  "caseEcostyle",
  "caseHockeyfood",
  "caseLisa",
  "caseTennisfood",
  "caseVandaglas",
];

/** Every page-level schema for a page: breadcrumb on sub-pages, plus Service or CreativeWork. */
export function pageSchemas(page: PageKey, locale: Locale): object[] {
  const out: object[] = [];
  if (page !== "home") out.push(breadcrumbSchema(page, locale));
  if (servicePages.includes(page)) out.push(serviceSchema(page, locale));
  if (casePages.includes(page)) out.push(caseSchema(page, locale));
  return out;
}
