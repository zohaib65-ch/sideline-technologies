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
  description: string;
  email: string;
  phone: string;
  offices: Office[];
  social: {
    linkedin: string;
    instagram: string;
    facebook: string;
    x: string;
  };
  /** Legal line shown after the auto-generated "© <year>" in the footer. */
  legal: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type SocialPlatform = "linkedin" | "instagram" | "facebook" | "x";

export interface SocialLink {
  /** Stable key used to pick the icon; independent of the display label. */
  id: SocialPlatform;
  label: string;
  href: string;
}
