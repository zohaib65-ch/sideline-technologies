/** Shapes of the static site content stored in `data/`. */

export interface Benefit {
  number: string;
  title: string;
  description: string;
  points: string[];
}

export interface FeaturedProject {
  title: string;
  category: string;
  image: string;
}

export interface CaseStudy {
  title: string;
  category: string;
  image: string;
  alt: string;
  cardSide: "left" | "right";
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  text: string;
}

export interface Service {
  /** Two-line heading, rendered with a line break between the parts. */
  title: [string, string];
  icon: string;
  description: string;
  tags: string[];
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TitledItem {
  title: string;
  description: string;
}

export type VacancyType = "Remote" | "On-Site";

export interface Vacancy {
  title: string;
  type: VacancyType;
  location: string;
  date: string;
}

export interface StorySection {
  title: string;
  paragraphs: string[];
}
