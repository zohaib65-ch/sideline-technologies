import { env } from "@/lib/env";
import type { Localized } from "@/types/content";
import type { NavLink, Office, SiteConfig, SocialLink } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Sideline Technologies",
  shortName: "SIDELINE",
  url: env.siteUrl,
  email: "hello@sideline.nl",
  phone: "+31 (0)70 123 4567",
  social: {
    linkedin: "https://www.linkedin.com/company/sideline-technologies/",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    x: "#",
  },
};

export const siteDescription: Localized<string> = {
  nl: "Wij bouwen software die werkt. Professionele softwareontwikkeling voor bedrijven die rekenen op kwaliteit.",
  en: "We build software that works. Professional development services for companies that rely on quality software solutions.",
};

export const offices: Localized<Office[]> = {
  nl: [
    { city: "Den Haag", country: "Nederland", label: "Sideline BV, Den Haag, Nederland" },
    { city: "Islamabad", country: "Pakistan", label: "Islamabad, Pakistan" },
  ],
  en: [
    { city: "The Hague", country: "Netherlands", label: "Sideline BV, The Hague, Netherlands" },
    { city: "Islamabad", country: "Pakistan", label: "Islamabad, Pakistan" },
  ],
};

/** Legal line shown after the auto-generated "© <year>" in the footer. */
export const legalLine: Localized<string> = {
  nl: "SIDELINE TECHNOLOGIES ALLE RECHTEN VOORBEHOUDEN – BEDRIJFSNR. 10443169 BTW-NR. 292233507",
  en: "SIDELINE TECHNOLOGIES ALL RIGHTS RESERVED – COMPANY NO. 10443169 VAT NO. 292233507",
};

export const navLinks: Localized<NavLink[]> = {
  nl: [
    { label: "HOME", page: "home" },
    { label: "WERK", page: "work" },
    { label: "DIENSTEN", page: "services" },
    { label: "OVER ONS", page: "about" },
    { label: "VACATURES", page: "careers" },
  ],
  en: [
    { label: "HOME", page: "home" },
    { label: "WORK", page: "work" },
    { label: "SERVICES", page: "services" },
    { label: "ABOUT", page: "about" },
    { label: "CAREERS", page: "careers" },
  ],
};

/** Social links shown as round brand icons in the footer. */
export const footerSocialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin },
  { id: "x", label: "X", href: siteConfig.social.x },
  { id: "facebook", label: "Facebook", href: siteConfig.social.facebook },
];
