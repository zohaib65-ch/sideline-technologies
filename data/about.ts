import type { Stat, StorySection, TitledItem } from "@/types/content";

export const companyStats: Stat[] = [
  { value: "300+", label: "Years of combined experience" },
  { value: "35+", label: "Senior developers" },
  { value: "25+", label: "Successfully completed projects" },
  {
    value: "100%",
    label: "Satisfied customers (otherwise we wouldn't have a business anymore)",
  },
];

export const storySections: StorySection[] = [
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
];

export const workPrinciples: TitledItem[] = [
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
];
