/** Shapes of global site configuration stored in `data/site.ts`. */

export interface Office {
  city: string;
  country: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  url: string;
  email: string;
  phone: string;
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

export type SocialPlatform = "linkedin" | "instagram" | "facebook" | "x";

export interface SocialLink {
  /** Stable key used to pick the icon; independent of the display label. */
  id: SocialPlatform;
  label: string;
  href: string;
}
