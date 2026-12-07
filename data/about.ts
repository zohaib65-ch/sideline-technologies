import type { Localized, Stat, StorySection, TitledItem } from "@/types/content";

export const companyStats: Localized<Stat[]> = {
  nl: [
    { value: "300+", label: "Jaar gecombineerde ervaring" },
    { value: "35+", label: "Senior developers" },
    { value: "25+", label: "Succesvol afgeronde projecten" },
    {
      value: "100%",
      label: "Tevreden klanten (anders hadden we geen bedrijf meer)",
    },
  ],
  en: [
    { value: "300+", label: "Years of combined experience" },
    { value: "35+", label: "Senior developers" },
    { value: "25+", label: "Successfully completed projects" },
    {
      value: "100%",
      label: "Satisfied customers (otherwise we wouldn't have a business anymore)",
    },
  ],
};

export const storySections: Localized<StorySection[]> = {
  nl: [
    {
      title: "ONS VERHAAL",
      paragraphs: [
        "Begonnen in 2024 omdat we klaar waren met software die niet werkt. Ons team werkte eerder bij bedrijven die je waarschijnlijk kent. We weten hoe het hoort. Geen junioren die leren op jouw project. Onze mensen weten wat ze doen, en als ze het niet weten, zeggen ze dat eerlijk.",
      ],
    },
    {
      title: "WAT WE BELOVEN",
      paragraphs: [
        "Software die werkt, opgeleverd zoals afgesproken. We maken complexe technologie eenvoudig, zodat jij je kunt richten op je echte werk.",
      ],
    },
  ],
  en: [
    {
      title: "OUR STORY",
      paragraphs: [
        "Started in 2024 because we were fed up with software that doesn't work. Our team has previously worked at companies you probably know. We know how it's supposed to be. No juniors learning on your project. Our people know what they're doing—and if they don't, they'll tell you honestly.",
      ],
    },
    {
      title: "WHAT WE PROMISE",
      paragraphs: [
        "Software that works, delivered as agreed. We make complex technology simple so you can focus on your real work.",
      ],
    },
  ],
};

export const workPrinciples: Localized<TitledItem[]> = {
  nl: [
    { title: "Gebruik je hoofd", description: "Onze mensen denken mee, ze volgen niet blind" },
    {
      title: "300+ jaar ervaring",
      description: "Dat zijn heel wat fouten die we al voor je hebben gemaakt",
    },
    { title: "H.E.A.R.T", description: "Humble, Effective, Adaptable, Remarkable, Transparent" },
    {
      title: "Partners",
      description: "We denken na over jouw bedrijf (en zeggen eerlijk wat we ervan vinden)",
    },
  ],
  en: [
    { title: "Use your head", description: "Our people think along, they don't follow blindly" },
    {
      title: "300+ years of experience",
      description: "That's a lot of mistakes we've already made for you",
    },
    { title: "H.E.A.R.T", description: "Humble, Effective, Adaptable, Remarkable, Transparent" },
    {
      title: "Partners",
      description: "We think about your business (and tell you what we honestly think)",
    },
  ],
};
