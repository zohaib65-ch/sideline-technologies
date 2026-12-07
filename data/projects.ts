import type { CaseStudy, FeaturedProject, Localized } from "@/types/content";

export const featuredProjects: Localized<FeaturedProject[]> = {
  nl: [
    { title: "SHARE BEAR", category: "Mobiele app", image: "/images/projects/project-1.webp" },
    { title: "WAAFI", category: "Mobiele app", image: "/images/projects/project-2.webp" },
    {
      title: "GREY STATE",
      category: "Websiteontwikkeling",
      image: "/images/projects/project-3.webp",
    },
    {
      title: "RUGGED ANN",
      category: "Websiteontwikkeling",
      image: "/images/projects/project-4.webp",
    },
  ],
  en: [
    {
      title: "SHARE BEAR",
      category: "Mobile Application",
      image: "/images/projects/project-1.webp",
    },
    { title: "WAAFI", category: "Mobile Application", image: "/images/projects/project-2.webp" },
    {
      title: "GREY STATE",
      category: "Website Development",
      image: "/images/projects/project-3.webp",
    },
    {
      title: "RUGGED ANN",
      category: "Website Development",
      image: "/images/projects/project-4.webp",
    },
  ],
};

export const caseStudies: Localized<CaseStudy[]> = {
  nl: [
    {
      title: "LIVLYF",
      category: "Webontwikkeling",
      image: "/images/work/laptop-on-rocks.webp",
      alt: "Laptop op rotsen",
      cardSide: "right",
    },
    {
      title: "SHARE BEAR",
      category: "Appontwikkeling",
      image: "/images/work/share-bear-mobiles.webp",
      alt: "Schermen van de Share Bear-app",
      cardSide: "left",
    },
    {
      title: "PROJECT 3",
      category: "Webontwikkeling",
      image: "/images/work/project3.webp",
      alt: "Project 3",
      cardSide: "right",
    },
    {
      title: "PROJECT 4",
      category: "Webontwikkeling",
      image: "/images/work/project4.webp",
      alt: "Project 4",
      cardSide: "left",
    },
    {
      title: "PROJECT 5",
      category: "Webontwikkeling",
      image: "/images/work/project5.webp",
      alt: "Project 5",
      cardSide: "right",
    },
  ],
  en: [
    {
      title: "LIVLYF",
      category: "Web Development",
      image: "/images/work/laptop-on-rocks.webp",
      alt: "Laptop on rocks",
      cardSide: "right",
    },
    {
      title: "SHARE BEAR",
      category: "App Development",
      image: "/images/work/share-bear-mobiles.webp",
      alt: "Share Bear mobile screens",
      cardSide: "left",
    },
    {
      title: "PROJECT 3",
      category: "Web Development",
      image: "/images/work/project3.webp",
      alt: "Project 3",
      cardSide: "right",
    },
    {
      title: "PROJECT 4",
      category: "Web Development",
      image: "/images/work/project4.webp",
      alt: "Project 4",
      cardSide: "left",
    },
    {
      title: "PROJECT 5",
      category: "Web Development",
      image: "/images/work/project5.webp",
      alt: "Project 5",
      cardSide: "right",
    },
  ],
};
