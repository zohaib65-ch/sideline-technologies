import { env } from "@/lib/env";
import { pagePaths } from "@/lib/i18n";
import type { Localized } from "@/types/content";
import type { FooterContent, NavLink, Office, SiteConfig, SocialLink } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Sideline BV",
  shortName: "SIDELINE",
  url: env.siteUrl,
  // TODO: content from client – confirm this e-mail address.
  email: "hello@sideline.nl",
  phone: "+31 70 204 2140",
  phoneHref: "tel:+31702042140",
  // TODO: content from client – placeholder until Paul's calendar link is supplied.
  calendarUrl: "",
  kvk: "95012419",
  vat: "NL866971452B01",
  social: {
    linkedin: "https://www.linkedin.com/company/sideline-technologies/",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    x: "#",
  },
};

/** Phone number as written in each language. */
export const phoneDisplay: Localized<string> = {
  nl: "070 204 2140",
  en: "+31 70 204 2140",
};

export const siteDescription: Localized<string> = {
  nl: "Sideline is een softwarebedrijf uit Den Haag dat met een vast team van circa 50 ontwikkelaars in Islamabad software bouwt, vervangt en, met CodeGuard, meet en bewaakt.",
  en: "Sideline is a software company from The Hague that builds, replaces and, with CodeGuard, assesses and watches software, with a permanent team of around 50 developers in Islamabad.",
};

export const offices: Localized<Office[]> = {
  nl: [
    {
      city: "Den Haag",
      country: "Nederland",
      lines: ["Sideline BV", "Koninginnegracht 63", "2514 AG Den Haag"],
      street: "Koninginnegracht 63",
      postalCode: "2514 AG",
    },
    { city: "Islamabad", country: "Pakistan", lines: ["Ontwikkelteam", "Pakistan"] },
  ],
  en: [
    {
      city: "The Hague",
      country: "Netherlands",
      lines: ["Sideline BV", "Koninginnegracht 63", "2514 AG The Hague"],
      street: "Koninginnegracht 63",
      postalCode: "2514 AG",
    },
    { city: "Islamabad", country: "Pakistan", lines: ["Development team", "Pakistan"] },
  ],
};

/** Legal line shown after the auto-generated "© <year>" in the footer. */
export const legalLine: Localized<string> = {
  nl: `Sideline BV · KvK ${siteConfig.kvk} · btw ${siteConfig.vat}`,
  en: `Sideline BV · Chamber of Commerce ${siteConfig.kvk} · VAT ${siteConfig.vat}`,
};

/** Header menu. Careers is deliberately left out; it is linked from the footer. */
export const navLinks: Localized<NavLink[]> = {
  nl: [
    { label: "DIENSTEN", page: "services" },
    { label: "WERK", page: "work" },
    { label: "CODEGUARD", page: "codeguard" },
    { label: "OVER ONS", page: "about" },
  ],
  en: [
    { label: "SERVICES", page: "services" },
    { label: "WORK", page: "work" },
    { label: "CODEGUARD", page: "codeguard" },
    { label: "ABOUT US", page: "about" },
  ],
};

export const footerContent: Localized<FooterContent> = {
  nl: {
    tagline: "Software bouwen, vernieuwen en bewaken. Met AI, en met mensen die het controleren.",
    contactTitle: "Contact",
    bookCall: "Plan een gesprek",
    servicesTitle: "Diensten",
    services: [
      { label: "CodeGuard", href: pagePaths.codeguard },
      { label: "Nieuwe software bouwen", href: pagePaths.serviceBuild },
      { label: "Vervangen en uitbreiden", href: pagePaths.serviceReplace },
      { label: "Een vast team erbij", href: pagePaths.serviceTeam },
    ],
    careers: "Vacatures",
    codeguardLine:
      "CodeGuard is een dienst van Sideline · Assess (meten) · Fix (herstellen) · Watch (bewaken) · Care (onderhouden) · Run (beheren)",
  },
  en: {
    tagline: "Building, renewing and safeguarding software. With AI, and with people who check it.",
    contactTitle: "Contact",
    bookCall: "Book a call",
    servicesTitle: "Services",
    services: [
      { label: "CodeGuard", href: pagePaths.codeguard },
      { label: "Build new software", href: pagePaths.serviceBuild },
      { label: "Replace and extend", href: pagePaths.serviceReplace },
      { label: "A dedicated team", href: pagePaths.serviceTeam },
    ],
    careers: "Careers",
    codeguardLine: "CodeGuard is a service by Sideline · Assess · Fix · Watch · Care · Run",
  },
};

/** Social links shown as round brand icons in the footer. */
export const footerSocialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin },
  { id: "x", label: "X", href: siteConfig.social.x },
  { id: "facebook", label: "Facebook", href: siteConfig.social.facebook },
];
