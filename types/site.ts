/** Shapes of global site configuration stored in `data/site.ts`. */

export interface Office {
  city: string;
  country: string;
  /** Address lines as shown on the site, e.g. company, street, postcode + city. */
  lines: string[];
  street?: string;
  postalCode?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  calendarUrl: string;
  kvk: string;
  vat: string;
  social: {
    linkedin: string;
    instagram: string;
    facebook: string;
    x: string;
  };
}

export interface NavLink {
  label: string;
  page: import("@/lib/i18n").PageKey;
}

export interface FooterContent {
  tagline: string;
  contactTitle: string;
  bookCall: string;
  servicesTitle: string;
  /** Locale-less paths; the footer prefixes them per language. */
  services: { label: string; href: string }[];
  careers: string;
  codeguardLine: string;
}

export type SocialPlatform = "linkedin" | "instagram" | "facebook" | "x";

export interface SocialLink {
  /** Stable key used to pick the icon; independent of the display label. */
  id: SocialPlatform;
  label: string;
  href: string;
}
