import { env } from "@/lib/env";
import type { NavLink, SiteConfig, SocialLink } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Sideline Technologies",
  shortName: "SIDELINE",
  url: env.siteUrl,
  description:
    "We build software that works. Professional development services for companies that rely on quality software solutions.",
  email: "hello@sideline.nl",
  phone: "+31 (0)70 123 4567",
  offices: [
    { city: "The Hague", country: "Netherlands", label: "Sideline BV, The Hague, Netherlands" },
    { city: "Islamabad", country: "Pakistan", label: "Islamabad, Pakistan" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/sideline-technologies/",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    x: "#",
  },
  legal: "SIDELINE TECHNOLOGIES ALL RIGHTS RESERVED – COMPANY NO. 10443169 VAT NO. 292233507",
};

export const navLinks: NavLink[] = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "SERVICES", href: "/services" },
  { label: "ABOUT", href: "/about" },
  { label: "CAREERS", href: "/careers" },
];

/** Social links shown as round brand icons in the footer. */
export const footerSocialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: siteConfig.social.linkedin },
  { id: "x", label: "X", href: siteConfig.social.x },
  { id: "facebook", label: "Facebook", href: siteConfig.social.facebook },
];
