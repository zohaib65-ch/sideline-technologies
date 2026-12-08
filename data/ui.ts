import type { PageKey } from "@/lib/i18n";
import type { Localized } from "@/types/content";

/**
 * Interface copy (headings, buttons, labels, messages) per language.
 * The English object defines the shape; Dutch must match it exactly.
 */
const en = {
  nav: {
    getInTouch: "GET IN TOUCH",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primary: "Primary",
    mobile: "Mobile",
    home: "home",
  },
  footer: { label: "Footer", reachUs: "Reach us" },
  cta: {
    eyebrow: "Let's get started",
    eyebrowWork: "Need something like this too?",
    button: "Start your project",
    note: "Free conversation? 30 minutes, no obligations",
  },
  home: {
    heroTitle: "Software that's actually used. We make it work.",
    heroText: "Sideline builds software that works. No hassle, on time, on budget.",
    heroButton: "Start your project",
    whatYouGet: "What you get",
    workTitle: "Explore our work",
    workButton: "See All Work",
    workText:
      "Browse our curated portfolio showcasing a diverse range of projects. From sleek designs to innovative solutions, find inspiration that aligns with your vision and business needs.",
  },
  testimonials: {
    title: "What clients say",
    previous: "Previous review",
    next: "Next review",
    stars: (rating: number) => `${rating} out of 5 stars`,
  },
  faq: { title: "FAQS" },
  work: {
    title: "Our projects",
    intro: "Software that has to survive in the real world. And does.",
    viewCaseStudy: "VIEW CASE STUDY",
  },
  services: {
    heroTitle: "We build software that works.",
    heroText: 'Not "almost ready" or "an update is coming." Just: ready.',
    gridTitle: "What we do",
    gridText: "From first sketch to shipped product — the disciplines we bring to every project.",
  },
  about: {
    intro: "We're a software company. We build things that work. No fluff.",
    imageAlt: "Tennis court, shoes, phone, and card",
    numbers: "Our numbers",
    howWeWork: "HOW WE WORK",
    howWeWorkText:
      "Every line of code is written by someone who has done it before. We believe in quality, but not in perfection that never gets finished.",
    offices: "Our offices",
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
      `Sideline Technologies is hiring a ${title}. Work on software that companies truly rely on, in a senior team without bosses and with real ownership.`,
  },
  contact: {
    title: "Let's talk",
    subtitle: "Tell us about your project. We'll tell you honestly if we can help.",
    optional: "(Optional)",
    message: "Message",
    messagePlaceholder: "Tell Us What You Want to Build",
    send: "Send Message",
    thanks: "Thanks for reaching out!",
    thanksText: "Your email client should have opened. If not, email us directly at",
    mailSubject: (name: string) => `Project inquiry from ${name}`,
    mailLabels: { name: "Name", email: "Email", phone: "Phone", budget: "Budget" },
    errors: {
      nameRequired: "Please enter your name.",
      nameShort: "Please enter your full name.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalid: "Please enter a valid phone number.",
      messageRequired: "Please tell us about your project.",
      messageShort: (min: number) => `Please tell us a bit more (at least ${min} characters).`,
      tooLong: (max: number) => `Please keep this under ${max} characters.`,
    },
  },
  detail: {
    talkTitle: "Rather talk right away?",
    talkText:
      "Book a 20-minute call with Paul. Afterwards you know where to start and when we can begin.",
    talkButton: "Pick a time in the calendar",
    calendarTodo: "[TODO: content from client] Link to the calendar",
    orCall: "Or call",
    phone: "+31 70 204 2140",
    phoneHref: "tel:+31702042140",
    bookCall: "Book a call",
    clientsLabel: "We built or checked software for",
    onThisPage: "On this page",
    ask: "The ask",
    did: "What we did",
    result: "Result",
    moreWork: "More work",
    more: "More",
    imageTodo: "[TODO: image from client]",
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
    getInTouch: "NEEM CONTACT OP",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    primary: "Hoofdmenu",
    mobile: "Mobiel menu",
    home: "home",
  },
  footer: { label: "Footer", reachUs: "Bereik ons" },
  cta: {
    eyebrow: "Laten we beginnen",
    eyebrowWork: "Ook zoiets nodig?",
    button: "Start je project",
    note: "Gratis gesprek? 30 minuten, geheel vrijblijvend",
  },
  home: {
    heroTitle: "Software die echt gebruikt wordt. Wij laten het werken.",
    heroText: "Sideline bouwt software die werkt. Zonder gedoe, op tijd en binnen budget.",
    heroButton: "Start je project",
    whatYouGet: "Wat je krijgt",
    workTitle: "Bekijk ons werk",
    workButton: "Bekijk al ons werk",
    workText:
      "Blader door ons portfolio met uiteenlopende projecten. Van strakke ontwerpen tot innovatieve oplossingen: vind inspiratie die past bij jouw visie en bedrijf.",
  },
  testimonials: {
    title: "Wat klanten zeggen",
    previous: "Vorige review",
    next: "Volgende review",
    stars: (rating: number) => `${rating} van de 5 sterren`,
  },
  faq: { title: "VEELGESTELDE VRAGEN" },
  work: {
    title: "Onze projecten",
    intro: "Software die moet overleven in de echte wereld. En dat ook doet.",
    viewCaseStudy: "BEKIJK CASE",
  },
  services: {
    heroTitle: "Wij bouwen software die werkt.",
    heroText: 'Niet "bijna klaar" of "er komt een update aan". Gewoon: klaar.',
    gridTitle: "Wat we doen",
    gridText:
      "Van eerste schets tot opgeleverd product: de disciplines die we in elk project inzetten.",
  },
  about: {
    intro: "We zijn een softwarebedrijf. We bouwen dingen die werken. Zonder poespas.",
    imageAlt: "Tennisbaan, schoenen, telefoon en pas",
    numbers: "Onze cijfers",
    howWeWork: "HOE WE WERKEN",
    howWeWorkText:
      "Elke regel code wordt geschreven door iemand die het al eerder heeft gedaan. We geloven in kwaliteit, maar niet in perfectie die nooit af komt.",
    offices: "Onze kantoren",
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
      `Sideline Technologies zoekt een ${title}. Werk aan software waar bedrijven echt op rekenen, in een senior team zonder bazen en met echt eigenaarschap.`,
  },
  contact: {
    title: "Laten we praten",
    subtitle: "Vertel ons over je project. We zeggen je eerlijk of we kunnen helpen.",
    optional: "(Optioneel)",
    message: "Bericht",
    messagePlaceholder: "Vertel ons wat je wilt bouwen",
    send: "Verstuur bericht",
    thanks: "Bedankt voor je bericht!",
    thanksText: "Je e-mailprogramma zou nu geopend moeten zijn. Zo niet, mail ons dan direct via",
    mailSubject: (name: string) => `Projectaanvraag van ${name}`,
    mailLabels: { name: "Naam", email: "E-mail", phone: "Telefoon", budget: "Budget" },
    errors: {
      nameRequired: "Vul je naam in.",
      nameShort: "Vul je volledige naam in.",
      emailRequired: "Vul je e-mailadres in.",
      emailInvalid: "Vul een geldig e-mailadres in.",
      phoneInvalid: "Vul een geldig telefoonnummer in.",
      messageRequired: "Vertel ons iets over je project.",
      messageShort: (min: number) => `Vertel ons iets meer (minimaal ${min} tekens).`,
      tooLong: (max: number) => `Houd dit korter dan ${max} tekens.`,
    },
  },
  detail: {
    talkTitle: "Liever meteen praten?",
    talkText:
      "Plan een gesprek van twintig minuten met Paul. Daarna weet je waar je begint en wanneer we kunnen starten.",
    talkButton: "Kies een moment in de agenda",
    calendarTodo: "[TODO: content from client] Koppeling naar de agenda",
    orCall: "Of bel",
    phone: "070 204 2140",
    phoneHref: "tel:+31702042140",
    bookCall: "Plan een gesprek",
    clientsLabel: "Wij bouwden of controleerden software voor",
    onThisPage: "Op deze pagina",
    ask: "De vraag",
    did: "Wat we deden",
    result: "Resultaat",
    moreWork: "Meer werk",
    more: "Meer",
    imageTodo: "[TODO: content from client] Afbeelding",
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
export const pageSeo: Localized<Record<PageKey, { title: string; description: string }>> = {
  nl: {
    home: {
      title: "Softwareontwikkeling die werkt | Sideline Technologies",
      description:
        "Sideline bouwt software die werkt. Zonder gedoe, op tijd en binnen budget. Web, mobiel en maatwerksoftware door 35+ senior developers.",
    },
    work: {
      title: "Ons werk",
      description:
        "Software die moet overleven in de echte wereld. En dat ook doet. Bekijk cases van Sideline Technologies.",
    },
    services: {
      title: "Diensten",
      description:
        'UI/UX-design, app- en webontwikkeling, AI, digitale marketing en SEO. Software die werkt: niet "bijna klaar", gewoon klaar.',
    },
    about: {
      title: "Over ons",
      description:
        "We zijn een softwarebedrijf. We bouwen dingen die werken. 35+ senior developers met samen 300+ jaar ervaring.",
    },
    careers: {
      title: "Vacatures",
      description:
        "Werk aan software waar bedrijven echt op rekenen. Bekijk de openstaande vacatures bij Sideline Technologies.",
    },
    contact: {
      title: "Neem contact op",
      description:
        "Vertel ons over je project. We zeggen je eerlijk of we kunnen helpen. Gratis gesprek van 30 minuten, geheel vrijblijvend.",
    },
    codeguard: {
      title: "CodeGuard",
      description:
        "Wij meten je software van binnen en van buiten, lossen op wat er mis is en bewaken het daarna. Met een rapport dat je kunt doorsturen. Vaste prijs, vooraf bekend.",
    },
    scan: {
      title: "Gratis externe scan",
      description:
        "Zie wat een hacker ziet. Binnen twee werkdagen krijg je de uitkomst in gewone taal, zonder dat je ons toegang tot je code geeft.",
    },
    serviceBuild: {
      title: "Nieuwe software bouwen",
      description:
        "Van idee naar app in de store. Een app of webapp voor een vaste prijs, opgeleverd in releases. Met AI gebouwd, door engineers gecontroleerd.",
    },
    serviceReplace: {
      title: "Vervangen en uitbreiden",
      description:
        "Eerst begrijpen wat je systeem doet, dan vernieuwen, dan uitbouwen. Zonder dat je gebruikers er last van hebben.",
    },
    serviceTeam: {
      title: "Een vast team erbij",
      description:
        "Ontwikkelaars die bij jouw team aansluiten en blijven. Met dezelfde afspraken over code en controle die voor al ons werk gelden.",
    },
    caseFroy: {
      title: "Case: Froy",
      description:
        "Bezoekers en locals ontmoeten elkaar bij het eerste rondje. Van eerste versie naar betaalde passes in drie releases.",
    },
    caseEcostyle: {
      title: "Case: ECOstyle",
      description: "De Happy Veggie Moestuinplanner: AI maakt een moestuinplan voor jouw tuin.",
    },
    caseHockeyfood: {
      title: "Case: HockeyFood",
      description:
        "Het kennisplatform voor 160+ hockeyclubs, overgezet naar een nieuwe app en uitgebouwd.",
    },
    caseLisa: {
      title: "Case: LISA",
      description: "Ons team bouwt mee aan de trainingsmanager en de hockeyapp.",
    },
  },
  en: {
    home: {
      title: "Software That's Actually Used | Sideline Technologies",
      description:
        "Sideline builds software that works. No hassle, on time, on budget. Web, mobile and custom software by 35+ senior developers.",
    },
    work: {
      title: "Our Work",
      description:
        "Software that has to survive in the real world. And does. Explore case studies from Sideline Technologies.",
    },
    services: {
      title: "Services",
      description:
        'UI/UX design, app development, web development, AI, digital marketing and SEO. We build software that works — not "almost ready," just: ready.',
    },
    about: {
      title: "About Us",
      description:
        "We're a software company. We build things that work. No fluff. 35+ senior developers, 300+ years of combined experience.",
    },
    careers: {
      title: "Careers",
      description:
        "Work on software that companies truly rely on. And that you can be proud of. See current vacancies at Sideline Technologies.",
    },
    contact: {
      title: "Get In Touch",
      description:
        "Tell us about your project. We'll tell you honestly if we can help. Free 30-minute conversation, no obligations.",
    },
    codeguard: {
      title: "CodeGuard",
      description:
        "We assess your software from the inside and the outside, fix what is wrong and keep watching it. With a report you can forward. Fixed price, agreed up front.",
    },
    scan: {
      title: "Free external scan",
      description:
        "See what a hacker sees. Within two working days you get the outcome in plain language, without giving us access to your code.",
    },
    serviceBuild: {
      title: "Build new software",
      description:
        "From idea to app in the store. An app or web app for a fixed price, delivered in releases. Built with AI, checked by engineers.",
    },
    serviceReplace: {
      title: "Replace and extend",
      description:
        "First understand what your system does, then renew it, then extend it. Without your users noticing.",
    },
    serviceTeam: {
      title: "A dedicated team",
      description:
        "Developers who join your team and stay. With the same agreements on code and review that apply to all our work.",
    },
    caseFroy: {
      title: "Case: Froy",
      description:
        "Visitors and locals meet over the first round. From first version to paid passes in three releases.",
    },
    caseEcostyle: {
      title: "Case: ECOstyle",
      description:
        "The Happy Veggie garden planner: AI makes a vegetable garden plan for your garden.",
    },
    caseHockeyfood: {
      title: "Case: HockeyFood",
      description: "The knowledge platform for 160+ hockey clubs, moved to a new app and extended.",
    },
    caseLisa: {
      title: "Case: LISA",
      description: "Our team helps build the training manager and the hockey app.",
    },
  },
};
