import { pagePaths } from "@/lib/i18n";
import type { Localized, ServiceSummary } from "@/types/content";

/** The four services, shown on the homepage and the services overview. */
export const services: Localized<ServiceSummary[]> = {
  nl: [
    {
      key: "codeguard",
      title: "CodeGuard",
      description:
        "Meten hoe je software ervoor staat, herstellen wat mis is en het daarna bewaken. Met bewijs dat je kunt doorsturen.",
      href: pagePaths.codeguard,
    },
    {
      key: "build",
      title: "Nieuwe software bouwen",
      description: "Van idee naar app in de store. Release voor release, met vaste prijs en datum.",
      href: pagePaths.serviceBuild,
    },
    {
      key: "replace",
      title: "Vervangen en uitbreiden",
      description:
        "Je oude systeem begrijpen, vernieuwen en uitbouwen. Zonder dat je gebruikers er last van hebben.",
      href: pagePaths.serviceReplace,
    },
    {
      key: "team",
      title: "Een vast team erbij",
      description:
        "Ontwikkelaars die bij jouw team aansluiten en blijven. Met onze afspraken over code.",
      href: pagePaths.serviceTeam,
    },
  ],
  en: [
    {
      key: "codeguard",
      title: "CodeGuard",
      description:
        "Assess where your software stands, fix what is wrong and keep watching it. With proof you can forward.",
      href: pagePaths.codeguard,
    },
    {
      key: "build",
      title: "Build new software",
      description:
        "From idea to app in the store. Release by release, with a fixed price and date.",
      href: pagePaths.serviceBuild,
    },
    {
      key: "replace",
      title: "Replace and extend",
      description: "Understand, renew and extend your legacy system. Without your users noticing.",
      href: pagePaths.serviceReplace,
    },
    {
      key: "team",
      title: "A dedicated team",
      description: "Developers who join your team and stay. With our agreements on code.",
      href: pagePaths.serviceTeam,
    },
  ],
};
