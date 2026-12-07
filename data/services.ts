import type { Localized, Service } from "@/types/content";

export const services: Localized<Service[]> = {
  nl: [
    {
      title: ["UI/UX", "Design"],
      icon: "/images/service-icons/uiux.svg",
      description:
        "Design is meer dan uiterlijk: het gaat om soepele, intuïtieve ervaringen waar gebruikers van houden. Ons UI/UX-team brengt ideeën tot leven met ontwerpen die er niet alleen goed uitzien, maar ook echt resultaat opleveren.",
      tags: ["Prototyping", "Onderzoek", "Wireframing", "Design system", "Motion design"],
    },
    {
      title: ["App", "Development"],
      icon: "/images/service-icons/app.svg",
      description:
        "We maken van jouw ideeën snelle, gebruiksvriendelijke mobiele apps. Voor iOS of Android: onze apps boeien gebruikers en zetten groei binnen handbereik.",
      tags: ["iOS-appontwikkeling", "Android-appontwikkeling"],
    },
    {
      title: ["Web", "Development"],
      icon: "/images/service-icons/web.svg",
      description:
        "We bouwen snelle, dynamische websites op maat van jouw bedrijf. Ons team levert moderne, responsieve, schaalbare en veilige weboplossingen die soepel werken en groei stimuleren.",
      tags: [
        "Maatwerk webapplicaties",
        "CMS-ontwikkeling",
        "API- en backendontwikkeling",
        "E-commerceontwikkeling",
      ],
    },
    {
      title: ["Artificial", "Intelligence"],
      icon: "/images/service-icons/ai.svg",
      description:
        "We zetten complexe data om in bruikbare inzichten met geavanceerde AI. Van voorspellende analyses tot machine learning: onze oplossingen helpen bedrijven processen te automatiseren, prestaties te verbeteren en moeiteloos te innoveren.",
      tags: [
        "Machine learning-modules",
        "Natural Language Processing (NLP)",
        "Voorspellende analyses",
        "AI-gedreven automatisering",
      ],
    },
    {
      title: ["Digital", "Marketing"],
      icon: "/images/service-icons/marketing.svg",
      description:
        "Vergroot je bereik en domineer de zoekmachines. We bouwen gerichte, datagedreven campagnes die gekwalificeerd verkeer opleveren en conversies verhogen.",
      tags: ["Social media en ecosystemen", "Marketingautomatisering", "Geavanceerde analytics"],
    },
    {
      title: ["Zoekmachine-", "optimalisatie (SEO)"],
      icon: "/images/service-icons/seo.svg",
      description:
        "Hoger in de zoekresultaten en meer gekwalificeerd organisch verkeer. We maken datagedreven SEO-strategieën, van technische audits en zoekwoordonderzoek tot on-page optimalisatie en linkbuilding, voor duurzame groei op de lange termijn.",
      tags: ["Zoekwoordonderzoek", "On-page optimalisatie", "Linkbuilding"],
    },
  ],
  en: [
    {
      title: ["UI/UX", "Design"],
      icon: "/images/service-icons/uiux.svg",
      description:
        "We believe design is more than just visuals: it's about creating seamless, intuitive experiences that users love. Our UI/UX team brings ideas to life with innovative designs that not only look stunning but also deliver real results.",
      tags: ["Prototyping", "Research", "Wireframing", "Design System", "Motion Design"],
    },
    {
      title: ["App", "Development"],
      icon: "/images/service-icons/app.svg",
      description:
        "We transform your ideas into high-performance, user-friendly mobile applications. Whether for iOS or Android, our apps are built to captivate users and put business growth right at their fingertips.",
      tags: ["iOS App Development", "Android App Development"],
    },
    {
      title: ["Web", "Development"],
      icon: "/images/service-icons/web.svg",
      description:
        "We build dynamic, high-performance websites tailored to your business needs. Our team combines cutting-edge, responsive, scalable and secure web solutions that deliver seamless user experiences and drive growth.",
      tags: [
        "Custom Web Applications",
        "CMS Development",
        "API & Backend Development",
        "E-Commerce Development",
      ],
    },
    {
      title: ["Artificial", "Intelligence"],
      icon: "/images/service-icons/ai.svg",
      description:
        "We transform complex data into actionable insights with advanced AI technology. From predictive analytics to machine learning, our solutions help businesses automate processes, optimize performance, and drive innovation effortlessly.",
      tags: [
        "Machine Learning Modules",
        "Natural Language Processing (NLP)",
        "Predictive Analytics",
        "AI-Powered Automation",
      ],
    },
    {
      title: ["Digital", "Marketing"],
      icon: "/images/service-icons/marketing.svg",
      description:
        "Expand your global reach and dominate search engines. We build targeted, data-backed digital campaigns that drive qualified traffic and boost conversions.",
      tags: ["Social Media & Ecosystems", "Marketing Automation", "Advanced Analytics"],
    },
    {
      title: ["Search Engine", "Optimization -SEO"],
      icon: "/images/service-icons/seo.svg",
      description:
        "Rank higher on search engines and attract qualified organic traffic. We craft data-driven SEO strategies, from technical audits and keyword research to on-page optimization and link building that deliver sustainable, long-term growth.",
      tags: ["Keyword Research", "On-Page Optimization", "Link Building"],
    },
  ],
};
