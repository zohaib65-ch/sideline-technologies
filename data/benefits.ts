import type { Benefit, Localized } from "@/types/content";

export const benefits: Localized<Benefit[]> = {
  nl: [
    {
      number: "01",
      title: "Sneller live",
      description:
        'Andere bedrijven praten over "agile" en "sprints". Wij leveren gewoon. Terwijl de concurrentie nog plant, draait jouw software al.',
      points: [
        "Sneller dan traditionele ontwikkeling",
        "Direct bruikbare software, geen bètabugs",
        "Efficiënte processen zonder overhead",
        "We doen het in één keer goed",
      ],
    },
    {
      number: "02",
      title: "Direct beschikbaar",
      description:
        "Wachtlijsten zijn voor restaurants, niet voor software. Onze developers kunnen vandaag starten. Letterlijk.",
      points: [
        "Binnen enkele dagen starten (waarom zou je wachten?)",
        'Geen smoesjes over "volle agenda\'s"',
        "Toegang tot echte senior developers",
        "Het team groeit mee met je ambities",
      ],
    },
    {
      number: "03",
      title: "Betere kwaliteit",
      description:
        "Iedereen kan code schrijven. Goede code schrijven is een ander verhaal. Onze 35+ senior developers hebben het al eerder gedaan. Geen experimenten op jouw kosten.",
      points: [
        "300+ jaar ervaring (ja, we hebben het geteld)",
        "Bewezen bij bedrijven die je kent",
        "Schaalbaar vanaf dag één",
        "Code waar je opvolgers niet over vloeken",
      ],
    },
    {
      number: "04",
      title: "Geen verrassingen",
      description:
        "We houden je op de hoogte. Altijd. Goed nieuws, slecht nieuws, rare bugs: je hoort het van ons voordat je het zelf ontdekt.",
      points: [
        "Wekelijkse updates (of vaker als je wilt)",
        "Directe lijn met je developers",
        "We denken proactief mee",
        "Partners, geen leveranciers die verdwijnen",
      ],
    },
  ],
  en: [
    {
      number: "01",
      title: "Faster to Live",
      description:
        'Other companies talk about "agile" and "sprints." We just deliver. While the competition is still planning, your software is already running.',
      points: [
        "Faster than traditional development",
        "Instantly usable software, no beta bugs",
        "Efficient processes without overhead",
        "We get it right the first time",
      ],
    },
    {
      number: "02",
      title: "Instantly Available",
      description:
        "Waitlists are for restaurants, not for software. Our developers can start today. Literally.",
      points: [
        "Start within days (why would you wait?)",
        'No excuses about "full schedules"',
        "Access to real senior developers",
        "Team scales with your ambitions",
      ],
    },
    {
      number: "03",
      title: "Better Quality",
      description:
        "Anyone can write code. Writing good code—that's a different story. Our 35+ senior developers have done it before. No experiments at your expense.",
      points: [
        "300+ years of experience (yes, we counted)",
        "Proven at companies you know",
        "Scalable from day one",
        "Code your successors won't curse",
      ],
    },
    {
      number: "04",
      title: "No Surprises",
      description:
        "We keep you informed. Always. Good news, bad news, weird bugs—you'll hear it from us before you discover it yourself.",
      points: [
        "Weekly updates (or more often if you like)",
        "Direct line to your developers",
        "We think proactively",
        "Partners, not suppliers who disappear",
      ],
    },
  ],
};
