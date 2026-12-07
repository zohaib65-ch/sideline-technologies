import type { NavLink, SiteConfig, SocialLink } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Sideline Technologies",
  shortName: "SIDELINE",
  url: "https://sidelineagency.nl",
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
  },
  legal:
    "© 2025 SIDELINE TECHNOLOGIES ALL RIGHTS RESERVED – COMPANY NO. 10443169 VAT NO. 292233507",
};

export const navLinks: NavLink[] = [
  { label: "HOME", href: "/" },
  { label: "WORK", href: "/work" },
  { label: "SERVICES", href: "/services" },
  { label: "ABOUT", href: "/about" },
  { label: "CAREERS", href: "/careers" },
];

/** Social links shown in the full-screen menu overlay. */
export const menuSocialLinks: SocialLink[] = [
  { label: "LINKEDIN", href: siteConfig.social.linkedin },
  { label: "INSTAGRAM", href: siteConfig.social.instagram },
  { label: "FACEBOOK", href: siteConfig.social.facebook },
];

/** Social links shown as round brand icons in the footer. */
export const footerSocialLinks: SocialLink[] = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "X", href: "#" },
  { label: "Facebook", href: siteConfig.social.facebook },
];
