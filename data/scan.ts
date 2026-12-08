import type { Localized, ScanContent } from "@/types/content";

export const scanContent: Localized<ScanContent> = {
  nl: {
    title: "Wat ziet een hacker als hij naar jouw software kijkt?",
    lead: "Vul het formulier in. Binnen twee werkdagen krijg je de uitkomst in gewone taal, zonder dat je ons toegang tot je code geeft.",
    points: [
      "We kijken naar wat iedereen van buiten kan zien: openstaande poorten, vergeten subdomeinen, verouderde software, zwakke instellingen.",
      "We scannen alleen het domein dat je opgeeft, en alleen met jouw toestemming.",
      "Daarna bellen we je één keer om de uitkomst toe te lichten. Geen verkooppraatje.",
    ],
    form: {
      name: "Naam",
      email: "Zakelijk e-mailadres",
      emailHint: "Op hetzelfde domein als je applicatie, zodat we weten dat het van jou is.",
      url: "Adres van je applicatie",
      reason: "Waarom nu?",
      reasons: [
        "Een klant stuurt een security-vragenlijst",
        "Een investeerder kijkt mee",
        "Een klant vraagt om NIS2-bewijs",
        "Ik wil het gewoon weten",
      ],
      consent:
        "Ik ben bevoegd om toestemming te geven en geef Sideline toestemming om dit domein eenmalig van buitenaf te scannen. [TODO: content from client] Tekst juridisch laten toetsen",
      submit: "Vraag de gratis scan aan",
      mailSubject: "Aanvraag gratis externe scan",
      thanks: "[TODO: content from client] Bevestigingstekst na het versturen van de aanvraag",
      errors: {
        name: "Vul je naam in.",
        email: "Vul een geldig zakelijk e-mailadres in.",
        url: "Vul een geldig adres in, bijvoorbeeld https://app.jouwbedrijf.nl.",
        consent: "Geef toestemming om de scan uit te voeren.",
      },
    },
    compareTitle: "Wat de scan wel en niet is",
    freeScan: {
      title: "De gratis scan",
      description:
        "Van buitenaf, zonder toegang tot je code. Je ziet wat iedereen kan zien. Uitkomst binnen twee werkdagen, daarna één telefoontje om hem toe te lichten.",
    },
    assess: {
      title: "Assess · meten",
      description:
        "Van binnen en van buiten: we lezen je code, testen je applicatie en controleren elke bouwsteen. Drie weken bij een kleine applicatie, met een rapport dat je kunt doorsturen.",
    },
    codeguardLink: "Alles over CodeGuard",
    data: {
      title: "Wat we met je gegevens doen",
      description: "[TODO: content from client] Bewaartermijn en gebruik van de scangegevens",
    },
  },
  en: {
    title: "What does a hacker see when they look at your software?",
    lead: "Fill in the form. Within two working days you get the result in plain language, without giving us access to your code.",
    points: [
      "We look at what anyone can see from the outside: open ports, forgotten subdomains, outdated software, weak settings.",
      "We only scan the domain you give us, and only with your permission.",
      "Afterwards we call you once to explain the result. No sales pitch.",
    ],
    form: {
      name: "Name",
      email: "Business email address",
      emailHint: "On the same domain as your application, so we know it is yours.",
      url: "Address of your application",
      reason: "Why now?",
      reasons: [
        "A customer sends a security questionnaire",
        "An investor is looking",
        "A customer asks for NIS2 evidence",
        "I just want to know",
      ],
      consent:
        "I am authorised to give permission and allow Sideline to scan this domain once from the outside. [TODO: content from client] Have legal text reviewed",
      submit: "Request the free scan",
      mailSubject: "Request for a free external scan",
      thanks: "[TODO: content from client] Confirmation text after the request is sent",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid business email address.",
        url: "Please enter a valid address, for example https://app.yourcompany.com.",
        consent: "Please give permission to run the scan.",
      },
    },
    compareTitle: "What the scan is and is not",
    freeScan: {
      title: "The free scan",
      description:
        "From the outside, without access to your code. You see what anyone can see. Outcome within two working days, then one phone call to explain it.",
    },
    assess: {
      title: "Assess · assessment",
      description:
        "Inside and out: we read your code, test your application and check every component. Three weeks for a small application, with a report you can forward.",
    },
    codeguardLink: "All about CodeGuard",
    data: {
      title: "What we do with your details",
      description: "[TODO: content from client] Retention and use of the scan data",
    },
  },
};
