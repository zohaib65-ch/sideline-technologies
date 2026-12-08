import type { PageKey } from "@/lib/i18n";
import type { Localized } from "@/types/content";

/**
 * Interface copy (headings, buttons, labels, messages) per language.
 * The English object defines the shape; Dutch must match it exactly.
 */
const en = {
  nav: {
    startProject: "START YOUR PROJECT",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primary: "Primary",
    mobile: "Mobile",
    home: "home",
  },
  footer: { label: "Footer" },
  cta: {
    eyebrow: "Let's get started",
    eyebrowWork: "Need something like this too?",
    button: "Start your project",
    note: "A 20-minute call with Paul. Afterwards you know where to start.",
  },
  faq: { title: "FAQS" },
  work: {
    title: "What we built",
    intro:
      "Apps, web apps and platforms for companies and sports clubs. Built new, replaced, extended or assessed.",
  },
  services: {
    heroTitle: "What we do",
    heroText:
      "Sideline is a software company from The Hague that builds, replaces and, with CodeGuard, assesses and watches software, with a permanent team of around 50 developers in Islamabad. We build with AI, and an engineer reviews every change. Fixed price and fixed date per release or per assessment.",
  },
  careers: {
    title: "Join us",
    intro: "Work on software that companies truly rely on. And that you can be proud of.",
    people: "Our people",
    culture: "Our culture",
    heart: "We work with people who have H.E.A.R.T:",
    different: "Why we're different",
    located: "Where we're located",
    vacancies: "Current vacancies",
    vacanciesText: "Check out the roles we are currently hiring for!",
    apply: "Apply",
    applySubject: (title: string, location: string) => `Application: ${title} (${location})`,
    seeAll: "See All Jobs",
    type: { Remote: "Remote", "On-Site": "On-Site" },
    jobDescription: (title: string) =>
      `Sideline is hiring a ${title}. Work on software that companies truly rely on, in a senior team without bosses and with real ownership.`,
  },
  contact: {
    title: "Let's talk",
    subtitle: "Tell us about your project. We'll tell you honestly if we can help.",
    callTitle: "Book a 20-minute call with Paul",
    callText: "Afterwards you know where to start and when we can begin.",
    callButton: "Pick a time in the calendar",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Address",
    formTitle: "Or send us a message",
    optional: "(Optional)",
    message: "Message",
    messagePlaceholder: "Tell Us What You Want to Build",
    send: "Send Message",
    thanks: "Thanks for reaching out!",
    thanksText: "Your email client should have opened. If not, email us directly at",
    mailSubject: (name: string) => `Project inquiry from ${name}`,
    mailLabels: { name: "Name", email: "Email", phone: "Phone", budget: "Budget" },
  },
  form: {
    sending: "Sending…",
    error: "Something went wrong. Please try again, or email us directly at",
    sendAnother: "Send another message",
  },
  validation: {
    required: "This field is required.",
    nameShort: "Please enter your full name.",
    email: "Please enter a valid email address.",
    phone: "Please enter a valid phone number.",
    url: "Please enter a valid address, for example https://app.yourcompany.com.",
    messageShort: (min: number) => `Please tell us a bit more (at least ${min} characters).`,
    tooLong: (max: number) => `Please keep this under ${max} characters.`,
    consent: "Please give permission to run the scan.",
  },
  detail: {
    talkTitle: "Rather talk right away?",
    talkText:
      "Book a 20-minute call with Paul. Afterwards you know where to start and when we can begin.",
    talkButton: "Pick a time in the calendar",
    orCall: "Or call",
    phone: "+31 70 204 2140",
    phoneHref: "tel:+31702042140",
    bookCall: "Book a call",
    scanButton: "See what a hacker sees",
    allCases: "All cases",
    clientsLabel: "We built or checked software for",
    onThisPage: "On this page",
    ask: "The ask",
    did: "What we did",
    result: "Result",
    moreWork: "More work",
    more: "More",
  },
  error: {
    badge: "Oops",
    title: "Something went wrong",
    text: "An unexpected error occurred. Try again, or head back to the homepage.",
    retry: "Try again",
    home: "Back to home",
  },
};

export type UiStrings = typeof en;

const nl: UiStrings = {
  nav: {
    startProject: "START JE PROJECT",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    primary: "Hoofdmenu",
    mobile: "Mobiel menu",
    home: "home",
  },
  footer: { label: "Footer" },
  cta: {
    eyebrow: "Laten we beginnen",
    eyebrowWork: "Ook zoiets nodig?",
    button: "Start je project",
    note: "Gesprek van twintig minuten met Paul. Daarna weet je waar je begint.",
  },
  faq: { title: "VEELGESTELDE VRAGEN" },
  work: {
    title: "Wat we bouwden",
    intro:
      "Apps, webapps en platforms voor bedrijven en sportclubs. Nieuw gebouwd, vervangen, uitgebreid of gemeten.",
  },
  services: {
    heroTitle: "Wat we doen",
    heroText:
      "Sideline is een softwarebedrijf uit Den Haag dat met een vast team van circa 50 ontwikkelaars in Islamabad software bouwt, vervangt en, met CodeGuard, meet en bewaakt. We bouwen met AI, en een engineer beoordeelt elke wijziging. Vaste prijs en vaste datum per release of per meting.",
  },
  careers: {
    title: "Werk bij ons",
    intro: "Werk aan software waar bedrijven echt op rekenen. En waar je trots op kunt zijn.",
    people: "Onze mensen",
    culture: "Onze cultuur",
    heart: "We werken met mensen die H.E.A.R.T hebben:",
    different: "Waarom we anders zijn",
    located: "Waar we zitten",
    vacancies: "Openstaande vacatures",
    vacanciesText: "Bekijk de rollen waarvoor we nu mensen zoeken!",
    apply: "Solliciteer",
    applySubject: (title: string, location: string) => `Sollicitatie: ${title} (${location})`,
    seeAll: "Bekijk alle vacatures",
    type: { Remote: "Remote", "On-Site": "Op locatie" },
    jobDescription: (title: string) =>
      `Sideline zoekt een ${title}. Werk aan software waar bedrijven echt op rekenen, in een senior team zonder bazen en met echt eigenaarschap.`,
  },
  contact: {
    title: "Laten we praten",
    subtitle: "Vertel ons over je project. We zeggen je eerlijk of we kunnen helpen.",
    callTitle: "Plan een gesprek van twintig minuten met Paul",
    callText: "Daarna weet je waar je begint en wanneer we kunnen starten.",
    callButton: "Kies een moment in de agenda",
    phoneLabel: "Telefoon",
    emailLabel: "E-mail",
    addressLabel: "Adres",
    formTitle: "Of stuur ons een bericht",
    optional: "(Optioneel)",
    message: "Bericht",
    messagePlaceholder: "Vertel ons wat je wilt bouwen",
    send: "Verstuur bericht",
    thanks: "Bedankt voor je bericht!",
    thanksText: "Je e-mailprogramma zou nu geopend moeten zijn. Zo niet, mail ons dan direct via",
    mailSubject: (name: string) => `Projectaanvraag van ${name}`,
    mailLabels: { name: "Naam", email: "E-mail", phone: "Telefoon", budget: "Budget" },
  },
  form: {
    sending: "Bezig met versturen…",
    error: "Er ging iets mis. Probeer het opnieuw of mail ons direct via",
    sendAnother: "Nog een bericht sturen",
  },
  validation: {
    required: "Dit veld is verplicht.",
    nameShort: "Vul je volledige naam in.",
    email: "Vul een geldig e-mailadres in.",
    phone: "Vul een geldig telefoonnummer in.",
    url: "Vul een geldig adres in, bijvoorbeeld https://app.jouwbedrijf.nl.",
    messageShort: (min: number) => `Vertel ons iets meer (minimaal ${min} tekens).`,
    tooLong: (max: number) => `Houd dit korter dan ${max} tekens.`,
    consent: "Geef toestemming om de scan uit te voeren.",
  },
  detail: {
    talkTitle: "Liever meteen praten?",
    talkText:
      "Plan een gesprek van twintig minuten met Paul. Daarna weet je waar je begint en wanneer we kunnen starten.",
    talkButton: "Kies een moment in de agenda",
    orCall: "Of bel",
    phone: "070 204 2140",
    phoneHref: "tel:+31702042140",
    bookCall: "Plan een gesprek",
    scanButton: "Zie wat een hacker ziet",
    allCases: "Alle cases",
    clientsLabel: "Wij bouwden of controleerden software voor",
    onThisPage: "Op deze pagina",
    ask: "De vraag",
    did: "Wat we deden",
    result: "Resultaat",
    moreWork: "Meer werk",
    more: "Meer",
  },
  error: {
    badge: "Oeps",
    title: "Er ging iets mis",
    text: "Er is een onverwachte fout opgetreden. Probeer het opnieuw of ga terug naar de homepage.",
    retry: "Opnieuw proberen",
    home: "Terug naar home",
  },
};

export const ui: Localized<UiStrings> = { nl, en };

/** Page titles and descriptions for metadata, per language. */
export const pageSeo: Localized<
  Record<PageKey, { title: string; description: string; crumb: string }>
> = {
  nl: {
    home: {
      title: "Sideline BV: software bouwen, vervangen en bewaken",
      crumb: "Home",
      description:
        "Softwarebedrijf uit Den Haag met circa 50 ontwikkelaars in Islamabad. We bouwen met AI, een engineer beoordeelt elke wijziging. Vaste prijs, vaste datum.",
    },
    work: {
      title: "Cases: apps en platforms die we bouwden",
      crumb: "Werk",
      description:
        "Apps, webapps en platforms voor bedrijven en sportclubs. Nieuw gebouwd, vervangen, uitgebreid of gemeten.",
    },
    services: {
      title: "Diensten: CodeGuard, bouwen, vervangen, team",
      crumb: "Diensten",
      description:
        "CodeGuard, nieuwe software bouwen, vervangen en uitbreiden, en een vast team erbij. Vaste prijs en vaste datum per release of per meting.",
    },
    about: {
      title: "Over Sideline: softwarebedrijf uit Den Haag",
      crumb: "Over ons",
      description:
        "Sideline is een softwarebedrijf uit Den Haag, begonnen in 2024. Ons vaste team van circa 50 ontwikkelaars werkt vanuit Islamabad.",
    },
    careers: {
      title: "Vacatures bij Sideline",
      crumb: "Vacatures",
      description:
        "Werk aan software waar bedrijven echt op rekenen. Bekijk de openstaande vacatures bij Sideline.",
    },
    contact: {
      title: "Contact: plan een gesprek met Paul",
      crumb: "Contact",
      description:
        "Plan een gesprek van twintig minuten met Paul, bel 070 204 2140 of stuur ons een bericht. Sideline BV, Koninginnegracht 63, Den Haag.",
    },
    codeguard: {
      title: "CodeGuard: software meten, fixen en bewaken",
      crumb: "CodeGuard",
      description:
        "Wij meten je software van binnen en van buiten, lossen op wat er mis is en bewaken het daarna. Met een rapport om door te sturen. Vaste prijs vooraf.",
    },
    scan: {
      title: "Gratis externe beveiligingsscan",
      crumb: "Gratis scan",
      description:
        "Zie wat een hacker ziet. Binnen twee werkdagen krijg je de uitkomst in gewone taal, zonder dat je ons toegang tot je code geeft.",
    },
    serviceBuild: {
      title: "Nieuwe app of webapp laten bouwen",
      crumb: "Nieuwe software bouwen",
      description:
        "Van idee naar app in de store. Een app of webapp voor een vaste prijs, opgeleverd in releases. Met AI gebouwd, door engineers gecontroleerd.",
    },
    serviceReplace: {
      title: "Bestaande software vervangen en uitbreiden",
      crumb: "Vervangen en uitbreiden",
      description:
        "Eerst begrijpen wat je systeem doet, dan vernieuwen, dan uitbouwen. Zonder dat je gebruikers er last van hebben.",
    },
    serviceTeam: {
      title: "Een vast ontwikkelteam erbij",
      crumb: "Vast team",
      description:
        "Ontwikkelaars die bij jouw team aansluiten en blijven. Met dezelfde afspraken over code en controle die voor al ons werk gelden.",
    },
    caseFroy: {
      title: "Case Froy: mobiele app in drie releases",
      crumb: "Froy",
      description:
        "Bezoekers en locals ontmoeten elkaar bij het eerste rondje. Van eerste versie naar betaalde passes in drie releases.",
    },
    caseEcostyle: {
      title: "Case ECOstyle: moestuinplanner met AI",
      crumb: "ECOstyle",
      description:
        "De Happy Veggie Moestuinplanner voor ECOstyle: AI maakt een moestuinplan voor jouw tuin, uit een database van meer dan vijftig gewassen.",
    },
    caseHockeyfood: {
      title: "Case HockeyFood: platform voor hockeyclubs",
      crumb: "HockeyFood",
      description:
        "Het kennisplatform voor 160+ hockeyclubs, overgezet naar een nieuwe app en uitgebouwd, zonder dat clubs en trainers er last van hadden.",
    },
    caseLisa: {
      title: "Case LISA: vast team voor hockeyapps",
      crumb: "LISA",
      description:
        "Ontwikkelaars van Sideline werken mee in het team van LISA. Ons team bouwt mee aan de trainingsmanager en de hockeyapp.",
    },
    caseTennisfood: {
      title: "Case TennisFood: app voor tennistrainers",
      crumb: "TennisFood",
      description:
        "TennisFood: een app waarmee tennistrainers en coaches video's analyseren, feedback geven en de ontwikkeling van hun spelers bijhouden.",
    },
    caseVandaglas: {
      title: "Case Vandaglas: AI-platform gemeten en bewaakt",
      crumb: "Vandaglas",
      description:
        "Een met AI gebouwd orderplatform voor Vandaglas: eerst gemeten met CodeGuard, nu wekelijks bewaakt, onderhouden en uitgebouwd.",
    },
  },
  en: {
    home: {
      title: "Sideline BV: build, replace and safeguard software",
      crumb: "Home",
      description:
        "Software company from The Hague with around 50 developers in Islamabad. We build with AI, an engineer reviews every change. Fixed price, fixed date.",
    },
    work: {
      title: "Cases: apps and platforms we built",
      crumb: "Work",
      description:
        "Apps, web apps and platforms for companies and sports clubs. Built new, replaced, extended or assessed.",
    },
    services: {
      title: "Services: CodeGuard, build, replace, team",
      crumb: "Services",
      description:
        "CodeGuard, build new software, replace and extend, and a dedicated team. Fixed price and fixed date per release or per assessment.",
    },
    about: {
      title: "About Sideline: software company, The Hague",
      crumb: "About us",
      description:
        "Sideline is a software company from The Hague, started in 2024. Our permanent team of around 50 developers works from Islamabad.",
    },
    careers: {
      title: "Careers at Sideline",
      crumb: "Careers",
      description:
        "Work on software that companies truly rely on. And that you can be proud of. See current vacancies at Sideline.",
    },
    contact: {
      title: "Contact: book a call with Paul",
      crumb: "Contact",
      description:
        "Book a 20-minute call with Paul, call +31 70 204 2140 or send us a message. Sideline BV, Koninginnegracht 63, The Hague.",
    },
    codeguard: {
      title: "CodeGuard: assess, fix and watch software",
      crumb: "CodeGuard",
      description:
        "We assess your software from the inside and the outside, fix what is wrong and keep watching it. With a report you can forward. Fixed price, agreed up front.",
    },
    scan: {
      title: "Free external security scan",
      crumb: "Free scan",
      description:
        "See what a hacker sees. Within two working days you get the outcome in plain language, without giving us access to your code.",
    },
    serviceBuild: {
      title: "Build a new app or web app",
      crumb: "Build new software",
      description:
        "From idea to app in the store. An app or web app for a fixed price, delivered in releases. Built with AI, checked by engineers.",
    },
    serviceReplace: {
      title: "Replace and extend existing software",
      crumb: "Replace and extend",
      description:
        "First understand what your system does, then renew it, then extend it. Without your users noticing.",
    },
    serviceTeam: {
      title: "Add a dedicated development team",
      crumb: "Dedicated team",
      description:
        "Developers who join your team and stay. With the same agreements on code and review that apply to all our work.",
    },
    caseFroy: {
      title: "Case Froy: mobile app in three releases",
      crumb: "Froy",
      description:
        "Visitors and locals meet over the first round. From first version to paid passes in three releases.",
    },
    caseEcostyle: {
      title: "Case ECOstyle: AI vegetable garden planner",
      crumb: "ECOstyle",
      description:
        "The Happy Veggie garden planner for ECOstyle: AI makes a vegetable garden plan for your garden, from a database of more than fifty crops.",
    },
    caseHockeyfood: {
      title: "Case HockeyFood: platform for hockey clubs",
      crumb: "HockeyFood",
      description:
        "The knowledge platform for 160+ hockey clubs, moved to a new app and extended, without clubs and trainers noticing.",
    },
    caseLisa: {
      title: "Case LISA: dedicated team for hockey apps",
      crumb: "LISA",
      description:
        "Sideline developers work inside LISA's team. Our team helps build the training manager and the hockey app.",
    },
    caseTennisfood: {
      title: "Case TennisFood: app for tennis trainers",
      crumb: "TennisFood",
      description:
        "TennisFood: an app that helps tennis trainers and coaches analyse videos, give feedback and track their players' development.",
    },
    caseVandaglas: {
      title: "Case Vandaglas: AI platform assessed and watched",
      crumb: "Vandaglas",
      description:
        "An order platform built with AI for Vandaglas: first assessed with CodeGuard, now watched every week, maintained and extended.",
    },
  },
};
