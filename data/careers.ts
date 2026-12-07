import type { Stat, TitledItem, Vacancy } from "@/types/content";

export const careerStats: Stat[] = [
  { value: "300+", label: "Years of combined experience" },
  { value: "35+", label: "Team members" },
  { value: "25+", label: "Successful projects" },
  { value: "100%", label: "Returning customers" },
];

export const cultureValues: TitledItem[] = [
  { title: "Humble", description: "Know a lot, keep learning" },
  { title: "Effective", description: "Do what matters" },
  { title: "Adaptable", description: "Roll with the change" },
  { title: "Remarkable", description: "Have something special" },
  { title: "Transparent", description: "Tell it like it is" },
];

export const cultureDifferentiators: TitledItem[] = [
  { title: "No bosses", description: "You decide how you do your work" },
  { title: "True ownership", description: "Your project, your responsibility" },
  { title: "Mistakes are allowed", description: "Learning is part of it, lying is not" },
  { title: "Always better", description: "Yesterday was fine, tomorrow can be better" },
];

export const vacancies: Vacancy[] = [
  { title: "QA Lead", type: "Remote", location: "Amsterdam", date: "01 Feb, 2025" },
  { title: "Head of Marketing", type: "Remote", location: "Amsterdam", date: "01 Feb, 2025" },
  { title: "Product Owner", type: "On-Site", location: "Amsterdam", date: "01 Feb, 2025" },
  { title: "Senior NodeJS Developer", type: "Remote", location: "Amsterdam", date: "01 Feb, 2025" },
  {
    title: "Technical Product Manager",
    type: "Remote",
    location: "Pakistan",
    date: "01 Feb, 2025",
  },
  { title: "QA Lead", type: "Remote", location: "Pakistan", date: "01 Feb, 2025" },
];
