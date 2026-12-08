import { pagePaths } from "@/lib/i18n";
import type { AboutContent, Localized, Stat, TitledItem } from "@/types/content";

/** Key figures, shown on the homepage and the about page. */
export const companyStats: Localized<Stat[]> = {
  nl: [
    { value: "50", label: "ontwikkelaars, circa" },
    { value: "2024", label: "begonnen" },
  ],
  en: [
    { value: "50", label: "developers, around" },
    { value: "2024", label: "started" },
  ],
};

/** The three promises, shown on the homepage and the about page. */
export const promises: Localized<TitledItem[]> = {
  nl: [
    {
      title: "Vaste prijs, vaste datum",
      description: "Per release of per meting. Wijzigingen pas na jouw akkoord.",
    },
    {
      title: "Elke week zien wat er staat",
      description: "Een testversie op je telefoon en een directe lijn met de ontwikkelaars.",
    },
    {
      title: "Je code blijft van jou",
      description:
        "Nooit gebruikt om AI te trainen. Wie je code inziet, staat met naam in de afspraak.",
    },
  ],
  en: [
    {
      title: "Fixed price, fixed date",
      description: "Per release or per assessment. Changes only after your approval.",
    },
    {
      title: "See progress every week",
      description: "A test version on your phone and a direct line to the developers.",
    },
    {
      title: "Your code stays yours",
      description: "Never used to train AI. Whoever views your code is named in the agreement.",
    },
  ],
};

export const aboutContent: Localized<AboutContent> = {
  nl: {
    title: "Over Sideline",
    intro:
      "Sideline is een softwarebedrijf uit Den Haag, begonnen in 2024. Ons vaste team van circa 50 ontwikkelaars werkt vanuit Islamabad en bouwt, vervangt en bewaakt software voor Nederlandse bedrijven en sportorganisaties.",
    imageAlt: "Tennisbaan, schoenen, telefoon en pas",
    facts: {
      eyebrow: "De feiten",
      title: "Wie we zijn",
      text: "We doen vier dingen: software meten en bewaken met CodeGuard, nieuwe apps en webapps bouwen voor een vaste prijs per release, oude software vervangen en uitbreiden, en een vast team ontwikkelaars leveren.",
      items: [
        { label: "Begonnen", text: "2024" },
        { label: "Kantoor", text: "Koninginnegracht 63, Den Haag" },
        { label: "Ontwikkelteam", text: "Circa 50 ontwikkelaars, Islamabad" },
        { label: "Disciplines", text: "Web, iOS, Android, backend en test" },
        { label: "KvK", text: "95012419" },
        { label: "Telefoon", text: "070 204 2140" },
      ],
    },
    promisesTitle: "Wat we beloven",
    story: {
      title: "Ons verhaal",
      text: "Sideline is in 2024 begonnen en zit in Den Haag. Ons vaste team werkt vanuit Islamabad. We bouwen zelf elke dag met AI, en daarom weten we waar het misgaat.",
    },
    together: {
      eyebrow: "Samenwerken",
      title: "Den Haag en Islamabad",
      text: "Je eerste gesprek voer je met Paul, in Den Haag. Het werk gebeurt door ons vaste team in Islamabad. Dat team is bij Sideline in dienst; we huren geen losse krachten in per project.",
      points: [
        {
          title: "Eén aanspreekpunt.",
          text: "[TODO: content from client] Wie na het eerste gesprek je vaste aanspreekpunt is",
        },
        {
          title: "Elke week zien wat er staat.",
          text: "Een testversie op je telefoon en een directe lijn met de ontwikkelaars.",
        },
        {
          title: "Taal en werktijden.",
          text: "We werken in het Engels. Onze werktijden overlappen met die van jou van 09:00 tot 14:00 CET.",
        },
        {
          title: "Met AI, door engineers gecontroleerd.",
          text: "Een engineer beoordeelt elke wijziging voordat hij live gaat.",
        },
        {
          title: "Je code blijft van jou.",
          text: "Nooit gebruikt om AI te trainen. Wie je code inziet, staat met naam in de afspraak.",
        },
      ],
    },
    numbersTitle: "Onze cijfers",
    officesTitle: "Onze kantoren",
    people: {
      title: "De mensen",
      members: [
        {
          // TODO: content from client: Paul's surname, role and photo
          name: "Paul",
          role: "Eerste aanspreekpunt",
          text: "Voert het eerste gesprek van twintig minuten.",
        },
      ],
      links: [
        { label: "Bekijk ons werk", href: pagePaths.work },
        { label: "Alles over CodeGuard", href: pagePaths.codeguard },
      ],
    },
  },
  en: {
    title: "About Sideline",
    intro:
      "Sideline is a software company from The Hague, started in 2024. Our permanent team of around 50 developers works from Islamabad and builds, replaces and safeguards software for Dutch companies and sports organisations.",
    imageAlt: "Tennis court, shoes, phone, and card",
    facts: {
      eyebrow: "The facts",
      title: "Who we are",
      text: "We do four things: assess and watch software with CodeGuard, build new apps and web apps for a fixed price per release, replace and extend legacy software, and provide a dedicated team of developers.",
      items: [
        { label: "Started", text: "2024" },
        { label: "Office", text: "Koninginnegracht 63, The Hague" },
        { label: "Development team", text: "Around 50 developers, Islamabad" },
        { label: "Disciplines", text: "Web, iOS, Android, backend and test" },
        { label: "Chamber of Commerce", text: "95012419" },
        { label: "Phone", text: "+31 70 204 2140" },
      ],
    },
    promisesTitle: "What we promise",
    story: {
      title: "Our story",
      text: "Sideline started in 2024 and is based in The Hague. Our permanent team works from Islamabad. We build with AI every day ourselves, which is why we know where it goes wrong.",
    },
    together: {
      eyebrow: "Working together",
      title: "The Hague and Islamabad",
      text: "Your first call is with Paul, in The Hague. The work is done by our permanent team in Islamabad. That team is employed by Sideline; we do not hire freelancers per project.",
      points: [
        {
          title: "One point of contact.",
          text: "[TODO: content from client] Who your contact is after the first call",
        },
        {
          title: "See progress every week.",
          text: "A test version on your phone and a direct line to the developers.",
        },
        {
          title: "Language and hours.",
          text: "We work in English. Our hours overlap with yours from 09:00 to 14:00 CET.",
        },
        {
          title: "Built with AI, checked by engineers.",
          text: "An engineer reviews every change before it goes live.",
        },
        {
          title: "Your code stays yours.",
          text: "Never used to train AI. Whoever views your code is named in the agreement.",
        },
      ],
    },
    numbersTitle: "Our numbers",
    officesTitle: "Our offices",
    people: {
      title: "The people",
      members: [
        {
          // TODO: content from client: Paul's surname, role and photo
          name: "Paul",
          role: "First point of contact",
          text: "Takes the first 20-minute call.",
        },
        // TODO: content from client: other people with name, role and photo
        { name: "Team member", role: "Role to follow" },
        { name: "Team member", role: "Role to follow" },
      ],
      links: [
        { label: "See our work", href: pagePaths.work },
        { label: "All about CodeGuard", href: pagePaths.codeguard },
      ],
    },
  },
};
