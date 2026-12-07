import type { Localized, Stat, TitledItem, Vacancy } from "@/types/content";

export const careerStats: Localized<Stat[]> = {
  nl: [
    { value: "300+", label: "Jaar gecombineerde ervaring" },
    { value: "35+", label: "Teamleden" },
    { value: "25+", label: "Succesvolle projecten" },
    { value: "100%", label: "Terugkerende klanten" },
  ],
  en: [
    { value: "300+", label: "Years of combined experience" },
    { value: "35+", label: "Team members" },
    { value: "25+", label: "Successful projects" },
    { value: "100%", label: "Returning customers" },
  ],
};

export const cultureValues: Localized<TitledItem[]> = {
  nl: [
    { title: "Humble", description: "Veel weten, blijven leren" },
    { title: "Effective", description: "Doen wat ertoe doet" },
    { title: "Adaptable", description: "Meebewegen met verandering" },
    { title: "Remarkable", description: "Iets bijzonders hebben" },
    { title: "Transparent", description: "Zeggen hoe het is" },
  ],
  en: [
    { title: "Humble", description: "Know a lot, keep learning" },
    { title: "Effective", description: "Do what matters" },
    { title: "Adaptable", description: "Roll with the change" },
    { title: "Remarkable", description: "Have something special" },
    { title: "Transparent", description: "Tell it like it is" },
  ],
};

export const cultureDifferentiators: Localized<TitledItem[]> = {
  nl: [
    { title: "Geen bazen", description: "Jij bepaalt hoe je je werk doet" },
    { title: "Echt eigenaarschap", description: "Jouw project, jouw verantwoordelijkheid" },
    { title: "Fouten mogen", description: "Leren hoort erbij, liegen niet" },
    { title: "Altijd beter", description: "Gisteren was prima, morgen kan beter" },
  ],
  en: [
    { title: "No bosses", description: "You decide how you do your work" },
    { title: "True ownership", description: "Your project, your responsibility" },
    { title: "Mistakes are allowed", description: "Learning is part of it, lying is not" },
    { title: "Always better", description: "Yesterday was fine, tomorrow can be better" },
  ],
};

/** Job titles stay in English in both languages, as is common in Dutch tech hiring. */
const jobs: Vacancy[] = [
  { title: "QA Lead", type: "Remote", location: "Amsterdam", datePosted: "2025-02-01" },
  { title: "Head of Marketing", type: "Remote", location: "Amsterdam", datePosted: "2025-02-01" },
  { title: "Product Owner", type: "On-Site", location: "Amsterdam", datePosted: "2025-02-01" },
  {
    title: "Senior NodeJS Developer",
    type: "Remote",
    location: "Amsterdam",
    datePosted: "2025-02-01",
  },
  {
    title: "Technical Product Manager",
    type: "Remote",
    location: "Pakistan",
    datePosted: "2025-02-01",
  },
  { title: "QA Lead", type: "Remote", location: "Pakistan", datePosted: "2025-02-01" },
];

export const vacancies: Localized<Vacancy[]> = { nl: jobs, en: jobs };
