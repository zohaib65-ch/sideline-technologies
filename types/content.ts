/** Shapes of the static site content stored in `data/`. */

import type { Locale } from "@/lib/i18n";

/** A value with one version per language. */
export type Localized<T> = Record<Locale, T>;

export type ServiceKey = "codeguard" | "build" | "replace" | "team";

/** One of the four services as shown in the overview cards. */
export interface ServiceSummary {
  key: ServiceKey;
  title: string;
  description: string;
  /** Locale-less path of the service page. */
  href: string;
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
  /** ISO date (YYYY-MM-DD); formatted per language when rendered. */
  datePosted: string;
}

interface TitledText {
  title: string;
  text: string;
}

export interface HomeContent {
  hero: {
    title: string;
    text: string;
    start: TitledText & { eyebrow: string };
    scan: TitledText & { eyebrow: string };
  };
  servicesTitle: string;
  work: TitledText & { button: string };
  codeguard: TitledText & { eyebrow: string; scanButton: string; moreLink: string };
  about: TitledText & { moreLink: string };
  start: TitledText;
}

export interface AboutContent {
  title: string;
  intro: string;
  imageAlt: string;
  facts: TitledText & { eyebrow: string; items: LabeledText[] };
  promisesTitle: string;
  story: TitledText;
  together: TitledText & { eyebrow: string; points: Point[] };
  numbersTitle: string;
  officesTitle: string;
  people: PeopleContent;
}

/** One person in a team block; without a photo the card shows their initials. */
export interface Person {
  name: string;
  role: string;
  text?: string;
  /** Path under /public, e.g. "/images/team/paul.webp". */
  photo?: string;
}

export interface PeopleContent {
  title: string;
  members: Person[];
  /** Small line under the cards, e.g. who else will be added. */
  note?: string;
  links: { label: string; href: string }[];
}

/* ---- Detail pages (CodeGuard, scan, service and case pages) ---- */

/** A list point with an optional bold lead-in ("Fixed price. Per release..."). */
export interface Point {
  title?: string;
  text: string;
}

/** A numbered step or card; `meta` is a small label such as "2 WORKING DAYS". */
export interface NumberedItem {
  title: string;
  text: string;
  meta?: string;
}

/** Projects that can appear as teaser cards. Only some have their own page. */
export type TeaserKey = "froy" | "ecostyle" | "hockeyfood" | "lisa" | "tennisfood" | "vandaglas";

export interface ProjectTeaser {
  title: string;
  category: string;
  description: string;
  /** Locale-less path of the case page, when it exists. */
  href?: string;
}

export type ServiceDetailKey = "build" | "replace" | "team";

export interface ServiceDetail {
  eyebrow: string;
  title: string;
  lead: string;
  introTitle: string;
  introText: string;
  /** Numbered phases shown right under the intro. */
  phases?: NumberedItem[];
  points?: { title?: string; items: Point[] };
  steps?: { title: string; items: NumberedItem[]; note?: string };
  projectsTitle: string;
  projects: TeaserKey[];
  talkText?: string;
}

export type CaseKey = "froy" | "ecostyle" | "hockeyfood" | "lisa" | "tennisfood" | "vandaglas";

export interface CaseDetail {
  title: string;
  category: string;
  service: { label: string; href: string };
  lead: string;
  ask: string;
  did: Point[];
  result: string;
  quote: string;
  more: TeaserKey[];
}

export interface TableData {
  head: string[];
  rows: string[][];
}

export interface ScanContent {
  title: string;
  lead: string;
  points: string[];
  form: {
    name: string;
    email: string;
    emailHint: string;
    url: string;
    reason: string;
    reasons: string[];
    consent: string;
    submit: string;
    /** Subject of the e-mail the form opens; gets the application address appended. */
    mailSubject: string;
    thanks: string;
    toastTitle: string;
    toastText: string;
  };
  compareTitle: string;
  freeScan: TitledItem;
  assess: TitledItem;
  codeguardLink: string;
  data: TitledItem;
}

export interface LabeledText {
  label: string;
  text: string;
}

export interface CodeGuardContent {
  hero: {
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    note: string;
    altPrompt: string;
    altLink: string;
  };
  /** In-page navigation; `id` matches a section id on the page. */
  sectionNav: { label: string; id: string }[];
  scanNavLabel: string;
  moments: { title: string; items: NumberedItem[]; footer: string; footerLink: string };
  read: {
    eyebrow: string;
    title: string;
    text: string;
    examples: { code: string; title: string; text: string }[];
    disclaimer: string;
  };
  process: {
    title: string;
    text: string;
    steps: NumberedItem[];
    nothingNote: string;
    teamCost: LabeledText;
  };
  proof: {
    title: string;
    points: Point[];
    scorecard: { label: string; rows: { label: string; verdict: string }[]; findings: string[] };
    realFinding: LabeledText;
  };
  modules: {
    title: string;
    items: (NumberedItem & { deliverable: string })[];
    why: LabeledText;
    combined: LabeledText;
    comboTitle: string;
    combos: TableData;
    runNote: string;
    devNote: string;
  };
  routes: {
    title: string;
    text: string;
    followsLabel: string;
    doneLabel: string;
    items: { title: string; text: string; follows: string; done: string }[];
    architecture: { eyebrow: string; title: string; text: string; why: LabeledText; note: string };
  };
  tools: { title: string; text: string; table: TableData; note: Point };
  agreements: {
    title: string;
    text: string;
    groups: { title: string; items: string[] }[];
    incidents: { title: string; table: TableData; note: string };
    verifiable: TitledItem;
  };
  pricing: {
    title: string;
    text: string;
    offerLabel: string;
    offerTitle: string;
    offerItems: string[];
    guarantee: LabeledText;
    prices: LabeledText[];
    bands: TitledItem[];
    bandsExtra: LabeledText;
    bandsNote: string;
  };
  faqTitle: string;
  faqs: Faq[];
  scanBlock: { eyebrow: string; title: string; text: string; button: string };
  talkText: string;
  capacityNote: string;
}
