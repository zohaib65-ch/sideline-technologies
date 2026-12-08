import type { HomeContent, Localized, TeaserKey } from "@/types/content";

/** Cases featured on the homepage and the work page, in this order. */
export const featuredCases: TeaserKey[] = ["froy", "ecostyle", "hockeyfood", "lisa"];

export const homeContent: Localized<HomeContent> = {
  nl: {
    hero: {
      title: "Sideline bouwt, vervangt en bewaakt software.",
      text: "Sideline is een softwarebedrijf uit Den Haag dat met een vast team van circa 50 ontwikkelaars in Islamabad software bouwt, vervangt en, met CodeGuard, meet en bewaakt. We bouwen met AI, en een engineer beoordeelt elke wijziging. Vaste prijs en vaste datum per release of per meting.",
      start: {
        eyebrow: "Iets laten bouwen",
        title: "Start je project",
        text: "Gesprek van twintig minuten met Paul. Daarna weet je waar je begint.",
      },
      scan: {
        eyebrow: "Software controleren",
        title: "Zie wat een hacker ziet",
        text: "Gratis externe scan, binnen twee werkdagen.",
      },
    },
    servicesTitle: "Wat we doen",
    work: {
      title: "Ons werk",
      text: "Apps, webapps en platforms voor bedrijven en sportclubs. Nieuw gebouwd, vervangen, uitgebreid of gemeten.",
      button: "Alle cases",
    },
    codeguard: {
      eyebrow: "CodeGuard",
      title: "Wie heeft jouw code eigenlijk gelezen?",
      text: "AI schrijft sneller dan iemand kan nalezen. Wij meten je software, lossen op wat er mis is en bewaken het daarna. Met een rapport dat je kunt doorsturen naar je klant, je investeerder of je auditor.",
      scanButton: "Zie wat een hacker ziet",
      moreLink: "Alles over CodeGuard",
    },
    about: {
      title: "Over ons",
      text: "Sideline is in 2024 begonnen en zit in Den Haag. Ons vaste team werkt vanuit Islamabad. We bouwen zelf elke dag met AI, en daarom weten we waar het misgaat.",
      moreLink: "Meer over Sideline",
    },
    start: {
      title: "Laten we beginnen",
      text: "Twintig minuten met Paul. Daarna weet je waar je begint en wanneer we kunnen starten. Een prijs krijg je zodra de omvang duidelijk is.",
    },
  },
  en: {
    hero: {
      title: "Sideline builds, replaces and safeguards software.",
      text: "Sideline is a software company from The Hague that builds, replaces and, with CodeGuard, assesses and watches software, with a permanent team of around 50 developers in Islamabad. We build with AI, and an engineer reviews every change. Fixed price and fixed date per release or per assessment.",
      start: {
        eyebrow: "Get something built",
        title: "Start your project",
        text: "A 20-minute call with Paul. Afterwards you know where to start.",
      },
      scan: {
        eyebrow: "Check your software",
        title: "See what a hacker sees",
        text: "Free external scan, within two working days.",
      },
    },
    servicesTitle: "What we do",
    work: {
      title: "Our work",
      text: "Apps, web apps and platforms for companies and sports clubs. Built new, replaced, extended or assessed.",
      button: "All cases",
    },
    codeguard: {
      eyebrow: "CodeGuard",
      title: "Who has actually read your code?",
      text: "AI writes faster than anyone can review. We assess your software, fix what is wrong and keep watching it. With a report you can forward to your customer, your investor or your auditor.",
      scanButton: "See what a hacker sees",
      moreLink: "All about CodeGuard",
    },
    about: {
      title: "About us",
      text: "Sideline started in 2024 and is based in The Hague. Our permanent team works from Islamabad. We build with AI every day ourselves, which is why we know where it goes wrong.",
      moreLink: "More about Sideline",
    },
    start: {
      title: "Let's get started",
      text: "Twenty minutes with Paul. Afterwards you know where to start and when we can begin. You get a price once the scope is clear.",
    },
  },
};
