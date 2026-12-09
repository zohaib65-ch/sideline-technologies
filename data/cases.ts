import { pagePaths } from "@/lib/i18n";
import type { CaseDetail, CaseKey, Localized, ProjectTeaser, TeaserKey } from "@/types/content";

/** Short project cards, used in "More work" and on the service and CodeGuard pages. */
export const projectTeasers: Localized<Record<TeaserKey, ProjectTeaser>> = {
  nl: {
    froy: {
      title: "Froy",
      category: "Mobiele app",
      description:
        "Bezoekers en locals ontmoeten elkaar bij het eerste rondje. Van eerste versie naar betaalde passes in drie releases.",
      href: pagePaths.caseFroy,
    },
    ecostyle: {
      title: "ECOstyle",
      category: "Webapp met AI",
      description: "De Happy Veggie Moestuinplanner: AI maakt een moestuinplan voor jouw tuin.",
      href: pagePaths.caseEcostyle,
    },
    hockeyfood: {
      title: "HockeyFood",
      category: "Vervangen en uitbreiden",
      description:
        "Het kennisplatform voor 160+ hockeyclubs, overgezet naar een nieuwe app en uitgebouwd.",
      href: pagePaths.caseHockeyfood,
    },
    lisa: {
      title: "LISA",
      category: "Vast team",
      description: "Ons team bouwt mee aan de trainingsmanager en de hockeyapp.",
      href: pagePaths.caseLisa,
    },
    tennisfood: {
      title: "TennisFood",
      category: "Mobiele app",
      description: "Een app waarmee tennistrainers hun spelers beter maken.",
      href: pagePaths.caseTennisfood,
    },
    vandaglas: {
      title: "Vandaglas",
      category: "Meten, bewaken en uitbreiden",
      description:
        "Een met AI gebouwd platform: eerst gemeten, nu bewaakt, onderhouden en uitgebouwd.",
      href: pagePaths.caseVandaglas,
    },
  },
  en: {
    froy: {
      title: "Froy",
      category: "Mobile app",
      description:
        "Visitors and locals meet over the first round. From first version to paid passes in three releases.",
      href: pagePaths.caseFroy,
    },
    ecostyle: {
      title: "ECOstyle",
      category: "Web app with AI",
      description:
        "The Happy Veggie garden planner: AI makes a vegetable garden plan for your garden.",
      href: pagePaths.caseEcostyle,
    },
    hockeyfood: {
      title: "HockeyFood",
      category: "Replace and extend",
      description: "The knowledge platform for 160+ hockey clubs, moved to a new app and extended.",
      href: pagePaths.caseHockeyfood,
    },
    lisa: {
      title: "LISA",
      category: "Dedicated team",
      description: "Our team helps build the training manager and the hockey app.",
      href: pagePaths.caseLisa,
    },
    tennisfood: {
      title: "TennisFood",
      category: "Mobile app",
      description: "An app that helps tennis trainers improve their players.",
      href: pagePaths.caseTennisfood,
    },
    vandaglas: {
      title: "Vandaglas",
      category: "Assess, watch and extend",
      description:
        "A platform built with AI: first assessed, now monitored, maintained and extended.",
      href: pagePaths.caseVandaglas,
    },
  },
};

/** Client names in the logo strip on the CodeGuard page. */
export const clientNames = ["Froy", "ECOstyle", "Vandaglas", "LISA", "HockeyFood", "TennisFood"];

export const caseDetails: Localized<Record<CaseKey, CaseDetail>> = {
  nl: {
    froy: {
      title: "Froy",
      category: "Mobiele app",
      service: { label: "Nieuwe software bouwen", href: pagePaths.serviceBuild },
      lead: "Bezoekers en locals ontmoeten elkaar bij het eerste rondje. Van eerste versie naar betaalde passes in drie releases.",
      ask: "Een app die bezoekers van een stad koppelt aan locals. De bezoeker trakteert op het eerste rondje, de local brengt kennis van de stad en gezelschap. Het idee moest snel getest worden, zonder meteen alles te bouwen.",
      did: [
        {
          title: "De eerste versie in acht weken.",
          text: "Een app voor iOS en Android met inloggen, profielen, matchen, chat en een noodknop. Bewust zonder betalen of beoordelingen: eerst leren of het werkt.",
        },
        {
          title: "Klaar voor publiek.",
          text: "Identiteitscontrole via een externe partij, verificatie per sms, beoordelingen na een ontmoeting, automatische moderatie, een kaart met filters, Nederlands en Engels, en uitbreiding van Amsterdam naar Utrecht.",
        },
        {
          title: "Groei en inkomsten.",
          text: "Betaalde passes via de App Store en Google Play, een dashboard voor locals met hun eigen cijfers, niveaus en badges, en automatische berichten om gebruikers terug te halen. Opgeleverd in drie releases, elk ingediend bij Apple en Google.",
        },
      ],
      result:
        "[TODO: content from client] Live in de stores sinds …, aantal gebruikers of matches, steden",
      quote: "[TODO: content from client] Quote, met naam en toestemming",
      more: ["ecostyle", "tennisfood"],
    },
    ecostyle: {
      title: "ECOstyle",
      category: "Webapp met AI",
      service: { label: "Nieuwe software bouwen", href: pagePaths.serviceBuild },
      lead: "De Happy Veggie Moestuinplanner: AI maakt een moestuinplan voor jouw tuin.",
      ask: "Een gratis online moestuinplanner voor beginnende moestuiniers, die mensen helpt plannen en ze tegelijk in contact brengt met ECOstyle-producten. Het moest live voor de kerst.",
      did: [
        {
          title: "Je tuin intekenen.",
          text: "Volle grond, moestuinbak of balkon, met de afmetingen. De app verdeelt de ruimte in vakken van 30 bij 30 centimeter.",
        },
        {
          title: "Kiezen en focus geven.",
          text: "Uit een database van meer dan vijftig gewassen, met zoeken en filters, en per plant hoeveel je ervan wilt.",
        },
        {
          title: "Een plan van AI.",
          text: "Een plattegrond, een zaai- en oogstkalender, welke planten goede buren zijn en tips tegen plagen. Het rapport komt per mail, met productadvies en een aanmelding voor de nieuwsbrief, volledig in de huisstijl van ECOstyle.",
        },
      ],
      result:
        "[TODO: content from client] Op tijd live? Aantal plannen, aanmeldingen voor de nieuwsbrief",
      quote: "[TODO: content from client] Quote, met naam en toestemming",
      more: ["froy", "tennisfood"],
    },
    hockeyfood: {
      title: "HockeyFood",
      category: "Vervangen en uitbreiden",
      service: { label: "Vervangen en uitbreiden", href: pagePaths.serviceReplace },
      lead: "Het kennisplatform voor 160+ hockeyclubs, overgezet naar een nieuwe app en uitgebouwd.",
      ask: "Het grootste online kennisplatform voor hockeyend Nederland, met trainingen en coachweken voor meer dan 160 verenigingen en duizenden trainers. Het platform draaide op verouderde software, en nieuwe functies toevoegen werd steeds lastiger.",
      did: [
        {
          title: "Vervangen.",
          text: "We vervingen het oude platform door een nieuwe app, zonder dat clubs en trainers er last van hadden.",
        },
        {
          title: "Uitbouwen.",
          text: "Daarna bouwden we nieuwe modules erop. [TODO: content from client] Welke modules",
        },
        {
          title: "Koppelen.",
          text: "HockeyFood is geïntegreerd in de clubapp die veel hockeyclubs gebruiken.",
        },
      ],
      result:
        "Een platform dat bijblijft, en klaar is voor nieuwe bonden en andere landen. [TODO: content from client] Concreet resultaat",
      quote: "[TODO: content from client] Quote, met naam en toestemming",
      more: ["froy", "ecostyle"],
    },
    lisa: {
      title: "LISA",
      category: "Vast team",
      service: { label: "Een vast team erbij", href: pagePaths.serviceTeam },
      lead: "Ons team bouwt mee aan de trainingsmanager en de hockeyapp.",
      ask: "LISA maakt ledenadministratie en clubapps voor sportverenigingen, met zo'n 130 clubspecifieke apps in de stores. Er stond meer op de planning dan het eigen team aankon.",
      did: [
        {
          title: "Een vast team.",
          text: "Ontwikkelaars van Sideline werken mee in het team van LISA. [TODO: content from client] Hoeveel, sinds wanneer",
        },
        {
          title: "Wat we bouwen.",
          text: "Onder meer de trainingsmanager en de hockeyapp. [TODO: content from client] Andere onderdelen",
        },
      ],
      result: "[TODO: content from client] Resultaat",
      quote: "[TODO: content from client] Quote, met naam en toestemming",
      more: ["froy", "ecostyle"],
    },
    tennisfood: {
      title: "TennisFood",
      category: "Mobiele app",
      service: { label: "Nieuwe software bouwen", href: pagePaths.serviceBuild },
      lead: "Een app waarmee tennistrainers hun spelers beter maken.",
      ask: "Een app waarmee tennistrainers en coaches hun spelers beter maken: video's analyseren, feedback geven en de ontwikkeling van een speler bijhouden.",
      did: [
        {
          text: "[TODO: content from client] Wat we bouwden: welke app, welke platformen, wat erin zit, hoe lang",
        },
      ],
      result: "[TODO: content from client] Resultaat",
      quote: "[TODO: content from client] Quote, met naam en toestemming",
      more: ["froy", "ecostyle"],
    },
    vandaglas: {
      title: "Vandaglas",
      category: "Meten, bewaken en uitbreiden",
      service: { label: "Meten, bewaken en uitbreiden", href: pagePaths.serviceReplace },
      lead: "Een met AI gebouwd platform: eerst gemeten, nu bewaakt, onderhouden en uitgebouwd.",
      ask: "Een eigen platform, gebouwd met AI-tools, om bestellingen te verwerken uit e-mails, bijlagen en klantgegevens. Het werkte, en het team wilde verder bouwen. Maar niemand wist precies hoe veilig het was.",
      did: [
        {
          title: "Meten.",
          text: "Eerst een volledige CodeGuard-meting: code, configuratie, componenten, testdekking en een gerichte pentest.",
        },
        {
          title: "Bewaken.",
          text: "Elke week een scan, dagelijks een controle op kwetsbaarheden in gebruikte pakketten, een maandrapport en elke twee weken een gesprek.",
        },
        {
          title: "Onderhouden en uitbreiden.",
          text: "Een vast aantal uren per maand voor bugs, updates en kleine verbeteringen. Nieuwe modules worden apart geoffreerd en pas gestart na akkoord.",
        },
      ],
      result: "[TODO: content from client] Resultaat in gewone taal",
      quote: "[TODO: content from client] Quote, met naam en toestemming",
      more: ["froy", "ecostyle"],
    },
  },
  en: {
    froy: {
      title: "Froy",
      category: "Mobile app",
      service: { label: "Build new software", href: pagePaths.serviceBuild },
      lead: "Visitors and locals meet over the first round. From first version to paid passes in three releases.",
      ask: "An app that connects visitors to a city with locals. The visitor buys the first round, the local brings knowledge of the city and company. The idea had to be tested quickly, without building everything at once.",
      did: [
        {
          title: "The first version in eight weeks.",
          text: "An app for iOS and Android with login, profiles, matching, chat and an emergency button. Deliberately without payments or ratings: first learn whether it works.",
        },
        {
          title: "Ready for the public.",
          text: "Identity verification by a third party, SMS verification, ratings after a meetup, automatic moderation, a map with filters, Dutch and English, and expansion from Amsterdam to Utrecht.",
        },
        {
          title: "Growth and revenue.",
          text: "Paid passes through the App Store and Google Play, a dashboard for locals with their own numbers, levels and badges, and automatic messages to win users back. Delivered in three releases, each submitted to Apple and Google.",
        },
      ],
      result:
        "[TODO: content from client] Live in the stores since …, number of users or matches, cities",
      quote: "[TODO: content from client] Quote, with name and permission",
      more: ["ecostyle", "tennisfood"],
    },
    ecostyle: {
      title: "ECOstyle",
      category: "Web app with AI",
      service: { label: "Build new software", href: pagePaths.serviceBuild },
      lead: "The Happy Veggie garden planner: AI makes a vegetable garden plan for your garden.",
      ask: "A free online vegetable garden planner for beginners, which helps people plan and also introduces them to ECOstyle products. It had to be live before Christmas.",
      did: [
        {
          title: "Draw your garden.",
          text: "Open ground, raised bed or balcony, with its size. The app divides the space into squares of 30 by 30 centimetres.",
        },
        {
          title: "Choose and set the focus.",
          text: "From a database of more than fifty crops, with search and filters, and how much of each plant you want.",
        },
        {
          title: "A plan from AI.",
          text: "A layout, a sowing and harvest calendar, which plants are good neighbours and tips against pests. The report arrives by email, with product advice and a newsletter sign-up, fully in ECOstyle's branding.",
        },
      ],
      result: "[TODO: content from client] Live on time? Number of plans, newsletter sign-ups",
      quote: "[TODO: content from client] Quote, with name and permission",
      more: ["froy", "tennisfood"],
    },
    hockeyfood: {
      title: "HockeyFood",
      category: "Replace and extend",
      service: { label: "Replace and extend", href: pagePaths.serviceReplace },
      lead: "The knowledge platform for 160+ hockey clubs, moved to a new app and extended.",
      ask: "The largest online knowledge platform for field hockey in the Netherlands, with training sessions and coaching weeks for more than 160 clubs and thousands of trainers. The platform ran on outdated software, and adding new features got harder and harder.",
      did: [
        {
          title: "Replace.",
          text: "We replaced the old platform with a new app, without clubs and trainers noticing.",
        },
        {
          title: "Extend.",
          text: "Then we built new modules on top. [TODO: content from client] Which modules",
        },
        {
          title: "Connect.",
          text: "HockeyFood is integrated into the club app many hockey clubs use.",
        },
      ],
      result:
        "A platform that keeps up, and is ready for new federations and other countries. [TODO: content from client] Concrete result",
      quote: "[TODO: content from client] Quote, with name and permission",
      more: ["froy", "ecostyle"],
    },
    lisa: {
      title: "LISA",
      category: "Dedicated team",
      service: { label: "A dedicated team", href: pagePaths.serviceTeam },
      lead: "Our team helps build the training manager and the hockey app.",
      ask: "LISA makes membership administration and club apps for sports clubs, with some 130 club-specific apps in the stores. There was more on the roadmap than their own team could handle.",
      did: [
        {
          title: "A dedicated team.",
          text: "Sideline developers work inside LISA's team. [TODO: content from client] How many, since when",
        },
        {
          title: "What we build.",
          text: "Among other things the training manager and the hockey app. [TODO: content from client] Other parts",
        },
      ],
      result: "[TODO: content from client] Result",
      quote: "[TODO: content from client] Quote, with name and permission",
      more: ["froy", "ecostyle"],
    },
    tennisfood: {
      title: "TennisFood",
      category: "Mobile app",
      service: { label: "Build new software", href: pagePaths.serviceBuild },
      lead: "An app that helps tennis trainers improve their players.",
      ask: "An app that helps tennis trainers and coaches improve their players: analysing videos, giving feedback and tracking a player's development.",
      did: [
        {
          text: "[TODO: content from client] What we built: which app, which platforms, what's in it, how long",
        },
      ],
      result: "[TODO: content from client] Result",
      quote: "[TODO: content from client] Quote, with name and permission",
      more: ["froy", "ecostyle"],
    },
    vandaglas: {
      title: "Vandaglas",
      category: "Assess, watch and extend",
      service: { label: "Assess, watch and extend", href: pagePaths.serviceReplace },
      lead: "A platform built with AI: first assessed, now monitored, maintained and extended.",
      ask: "An in-house platform built with AI tools, to process orders from emails, attachments and customer data. It worked, and the team wanted to keep building. But nobody knew exactly how secure it was.",
      did: [
        {
          title: "Assess.",
          text: "First a full CodeGuard assessment: code, configuration, components, test coverage and a targeted pentest.",
        },
        {
          title: "Watch.",
          text: "A scan every week, a daily check for vulnerabilities in packages in use, a monthly report and a call every two weeks.",
        },
        {
          title: "Maintain and extend.",
          text: "A fixed number of hours per month for bugs, updates and small improvements. New modules are quoted separately and only started after approval.",
        },
      ],
      result: "[TODO: content from client] Result in plain language",
      quote: "[TODO: content from client] Quote, with name and permission",
      more: ["froy", "ecostyle"],
    },
  },
};

/**
 * Demo images per project, reused from the existing image library.
 * [TODO: content from client] Replace with real screenshots of each project.
 */
export const projectImages: Record<TeaserKey, string> = {
  froy: "/froy.png",
  ecostyle: "/veg.jpg",
  hockeyfood: "/hockey.png",
  lisa: "/images/projects/project-2.webp",
  tennisfood: "/tennisfood.png",
  vandaglas: "/vandaglas.jpg",
};
