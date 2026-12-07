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
  };
  legal: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
