import type { Localized, ServiceDetail, ServiceDetailKey } from "@/types/content";

export const serviceDetails: Localized<Record<ServiceDetailKey, ServiceDetail>> = {
  nl: {
    build: {
      eyebrow: "Nieuwe software bouwen",
      title: "Van idee naar app in de store",
      lead: "Een app of webapp voor een vaste prijs, opgeleverd in releases. Met AI gebouwd, door engineers gecontroleerd.",
      introTitle: "Van idee naar app in de store. Release voor release",
      introText:
        "Je begint klein, met wat echt nodig is. Daarna bouwen we door in releases, elk met een eigen scope, opleverdatum en vaste prijs. Zo weet je bij elke stap wat je krijgt en wat het kost.",
      points: {
        title: "Zo werken we",
        items: [
          {
            title: "Eerst afbakenen.",
            text: "Per release staat op papier wat erin zit én wat er niet in zit.",
          },
          {
            title: "Vaste prijs, vaste datum.",
            text: "Per release, met betaling bij start en bij oplevering.",
          },
          {
            title: "Elke week zien wat er staat.",
            text: "Een testversie op je telefoon, ruim voor de oplevering.",
          },
          {
            title: "Wijzigingen pas na jouw akkoord.",
            text: "Met vooraf de gevolgen voor prijs en planning.",
          },
          {
            title: "Tot in de store.",
            text: "We dienen de app in bij Apple en Google en lossen afwijzingen op die door ons werk komen.",
          },
          {
            title: "Dertig dagen garantie na elke oplevering.",
            text: "Fouten binnen de afspraken herstellen we kosteloos.",
          },
        ],
      },
      steps: {
        title: "Vier stappen. Na stap twee ligt de prijs vast",
        items: [
          {
            title: "Begrijpen",
            text: "We zoeken uit wat er gebouwd moet worden en waarom. Jij keurt de beschrijving goed.",
          },
          {
            title: "Begroten",
            text: "Je krijgt een vaste prijs en een opleverdatum per release.",
          },
          {
            title: "Ontwerpen",
            text: "Je ziet de schermen en reageert erop, voordat er één regel code is.",
          },
          {
            title: "Bouwen",
            text: "Met AI, en een engineer die elke wijziging beoordeelt. Elke week zie je wat er staat.",
          },
        ],
        note: "Voor oplevering gaat wat wij bouwden door dezelfde meting als die van een klant. Daarna kies jij: onderhoud, bewaken of de volgende release.",
      },
      projectsTitle: "Wat we bouwden",
      projects: ["froy", "ecostyle", "tennisfood"],
      talkText:
        "Plan een gesprek van twintig minuten met Paul. Daarna weet je waar je begint en wanneer we kunnen starten. Een vaste prijs krijg je na de begroting.",
    },
    replace: {
      eyebrow: "Oude software vervangen en uitbreiden",
      title: "Je systeem werkt nog. Maar niemand durft eraan te komen",
      lead: "Eerst begrijpen wat het doet, dan vernieuwen, dan uitbouwen. Zonder dat je gebruikers er last van hebben.",
      introTitle: "Je systeem werkt nog. Maar niemand durft er meer aan te komen",
      introText:
        "Oude software vervangen begint niet met bouwen, maar met begrijpen. Wat doet het systeem precies, wat moet mee, en wat kan weg? Daarna vernieuwen we het, en bouwen we er nieuwe modules op. Zonder dat je gebruikers er last van hebben.",
      phases: [
        {
          title: "Begrijpen",
          text: "We brengen in kaart wat het systeem doet, ook wat nergens beschreven staat.",
        },
        {
          title: "Meten",
          text: "Is de opbouw nog houdbaar? Dan herstellen we. Zo niet, dan bouwen we opnieuw. De architectuurtoets onderbouwt die keuze.",
        },
        {
          title: "Vernieuwen",
          text: "Wat werkt en hoe het eruitziet blijft. De techniek eronder wordt nieuw.",
        },
        { title: "Uitbouwen", text: "Nieuwe modules, elk met een eigen scope, datum en prijs." },
      ],
      projectsTitle: "Wat we vernieuwden",
      projects: ["hockeyfood", "vandaglas"],
    },
    team: {
      eyebrow: "Een vast team erbij",
      title: "Een eigen product, te weinig handen",
      lead: "Ontwikkelaars die bij jouw team aansluiten en blijven. Met dezelfde afspraken over code en controle die voor al ons werk gelden.",
      introTitle: "Een eigen product, te weinig handen",
      introText:
        "Ontwikkelaars die bij jouw team aansluiten en blijven. Geen losse uren van wie er toevallig vrij is, maar een vast team dat je product leert kennen. Met dezelfde afspraken die voor al ons werk gelden.",
      points: {
        items: [
          {
            title: "Een vast team.",
            text: "Dezelfde mensen, maand na maand. Wie aan je product werkt, staat met naam in de afspraak.",
          },
          {
            text: "Ontwikkelaars voor web, iOS, Android, backend en test, uit ons vaste team in Islamabad.",
          },
          {
            title: "Jouw werkwijze.",
            text: "Ze werken in jouw sprints, jouw tools en jouw overleg.",
          },
          {
            title: "Onze afspraken over code.",
            text: "Je code blijft van jou, wordt nooit gebruikt om AI te trainen, en elke wijziging wordt beoordeeld voordat hij live gaat.",
          },
          {
            title: "Eerlijk over meten.",
            text: "Bouwt ons team mee aan je product, dan meet niet hetzelfde team. Wie de code schreef, keurt hem niet.",
          },
          {
            title: "Per maand, opzegbaar.",
            text: "[TODO: content from client] Opzegtermijn",
          },
        ],
      },
      projectsTitle: "Waar ons team meebouwt",
      projects: ["lisa"],
    },
  },
  en: {
    build: {
      eyebrow: "Build new software",
      title: "From idea to app in the store",
      lead: "An app or web app for a fixed price, delivered in releases. Built with AI, checked by engineers.",
      introTitle: "From idea to app in the store. Release by release",
      introText:
        "You start small, with what is really needed. Then we keep building in releases, each with its own scope, delivery date and fixed price. So at every step you know what you get and what it costs.",
      points: {
        title: "How we work",
        items: [
          {
            title: "Scope first.",
            text: "For each release it's on paper what is in it and what is not.",
          },
          {
            title: "Fixed price, fixed date.",
            text: "Per release, paid at the start and on delivery.",
          },
          {
            title: "See progress every week.",
            text: "A test version on your phone, well before delivery.",
          },
          {
            title: "Changes only after your approval.",
            text: "With the impact on price and planning agreed up front.",
          },
          {
            title: "All the way to the store.",
            text: "We submit the app to Apple and Google and fix rejections caused by our work.",
          },
          {
            title: "Thirty days of warranty after every delivery.",
            text: "We fix defects within scope free of charge.",
          },
        ],
      },
      steps: {
        title: "Four steps. After step two the price is fixed",
        items: [
          {
            title: "Understand",
            text: "We work out what needs to be built and why. You approve the description.",
          },
          { title: "Estimate", text: "You get a fixed price and a delivery date per release." },
          {
            title: "Design",
            text: "You see the screens and react to them, before there is a single line of code.",
          },
          {
            title: "Build",
            text: "With AI, and an engineer who reviews every change. Every week you see what is there.",
          },
        ],
        note: "Before delivery, what we built goes through the same assessment as a customer's. Then you choose: maintenance, monitoring or the next release.",
      },
      projectsTitle: "What we built",
      projects: ["froy", "ecostyle", "tennisfood"],
      talkText:
        "Book a 20-minute call with Paul. Afterwards you know where to start and when we can begin. You get a fixed price after the estimate.",
    },
    replace: {
      eyebrow: "Replace and extend legacy software",
      title: "Your system still works. But nobody dares to touch it",
      lead: "First understand what it does, then renew it, then extend it. Without your users noticing.",
      introTitle: "Your system still works. But nobody dares to touch it any more",
      introText:
        "Replacing legacy software doesn't start with building, but with understanding. What exactly does the system do, what must stay, and what can go? Then we renew it and build new modules on top. Without your users noticing.",
      phases: [
        {
          title: "Understand",
          text: "We map what the system does, including what isn't written down anywhere.",
        },
        {
          title: "Assess",
          text: "Is the structure still sustainable? Then we repair it. If not, we rebuild. The architecture review backs up that choice.",
        },
        {
          title: "Renew",
          text: "What works and how it looks stay. The technology underneath is renewed.",
        },
        { title: "Extend", text: "New modules, each with its own scope, date and price." },
      ],
      projectsTitle: "What we renewed",
      projects: ["hockeyfood", "vandaglas"],
    },
    team: {
      eyebrow: "A dedicated team",
      title: "Your own product, too few hands",
      lead: "Developers who join your team and stay. With the same agreements on code and review that apply to all our work.",
      introTitle: "Your own product, too few hands",
      introText:
        "Developers who join your team and stay. Not loose hours from whoever happens to be free, but a dedicated team that gets to know your product. With the same agreements that apply to all our work.",
      points: {
        items: [
          {
            title: "A dedicated team.",
            text: "The same people, month after month. Whoever works on your product is named in the agreement.",
          },
          {
            text: "Developers for web, iOS, Android, backend and QA, from our permanent team in Islamabad.",
          },
          {
            title: "Your way of working.",
            text: "They work in your sprints, your tools and your meetings.",
          },
          {
            title: "Our agreements on code.",
            text: "Your code stays yours, is never used to train AI, and every change is reviewed before it goes live.",
          },
          {
            title: "Honest about assessing.",
            text: "If our team helps build your product, the same team doesn't assess it. Whoever wrote the code doesn't approve it.",
          },
          { title: "Monthly, cancellable.", text: "[TODO: content from client] Notice period" },
        ],
      },
      projectsTitle: "Where our team helps build",
      projects: ["lisa"],
    },
  },
};
