import type { CaseStudy, FeaturedProject } from "@/types/content";

export const featuredProjects: FeaturedProject[] = [
  { title: "SHARE BEAR", category: "Mobile Application", image: "/images/projects/project-1.png" },
  { title: "WAAFI", category: "Mobile Application", image: "/images/projects/project-2.png" },
  { title: "GREY STATE", category: "Website Development", image: "/images/projects/project-3.png" },
  { title: "RUGGED ANN", category: "Website Development", image: "/images/projects/project-4.png" },
];

export const caseStudies: CaseStudy[] = [
  {
    title: "LIVLYF",
    category: "Web Development",
    image: "/images/work/laptop-on-rocks.png",
    alt: "Laptop on rocks",
    cardSide: "right",
  },
  {
    title: "SHARE BEAR",
    category: "App Development",
    image: "/images/work/share-bear-mobiles.png",
    alt: "Share Bear mobile screens",
    cardSide: "left",
  },
  {
    title: "PROJECT 3",
    category: "Web Development",
    image: "/images/work/project3.png",
    alt: "Project 3",
    cardSide: "right",
  },
  {
    title: "PROJECT 4",
    category: "Web Development",
    image: "/images/work/project4.png",
    alt: "Project 4",
    cardSide: "left",
  },
  {
    title: "PROJECT 5",
    category: "Web Development",
    image: "/images/work/project5.png",
    alt: "Project 5",
    cardSide: "right",
  },
];
