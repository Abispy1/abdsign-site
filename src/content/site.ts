// All homepage text lives here. Edit freely; components read from this file.

import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";

/** Projects whose case study has an App Store link (updates by itself) */
const liveAppCount = projects.filter((p) => caseStudies[p.slug]?.appStoreUrl).length;

export const site = {
  name: "Abdullah Al-Azzawi",
  title: "Abdullah Al-Azzawi — UI/UX Designer & Frontend Developer",
  description:
    "UI/UX designer & frontend developer based in Baghdad. I design and build Arabic-first web and mobile products.",
  email: "contact@abdsignworks.com",
  location: "Based in Baghdad, Iraq · Working worldwide",
  timeZone: "Asia/Baghdad",
  cv: {
    href: "/Abdullah-Al-Azzawi-CV.pdf",
    label: "Download CV",
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/abdsignworks" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullah-al-azzawi-235a56221" },
    { label: "GitHub", href: "https://github.com/Abispy1" },
  ],
};

export const hero = {
  headline: ["Hey, I'm", "Abdullah", "from Baghdad"],
  /** Which headline line gets the blue "selected text" highlight (0-based) */
  highlightLine: 1,
  intro:
    "UI/UX designer & frontend developer. I design and build Arabic-first web and mobile products.",
  status: "Available for work",
  timeLabel: "Baghdad",
  primaryCta: { label: "See my work", href: "#work" },
  photo: {
    src: "/images/me.jpeg",
    alt: "Portrait of Abdullah Al-Azzawi",
  },
};

export const nav = [
  { href: "/#topics", label: "Work" },
  { href: "/free-kits", label: "Free Kits" },
  { href: "/contact", label: "Contact" },
];

/** Shown in the dashboard top bar: big number, small label next to it */
export const stats = [
  { number: "5", label: "Years in design" },
  { number: String(liveAppCount), label: "Apps live on the App Store" },
  { number: "3", label: "Languages", detail: "Arabic, English, Turkish" },
];

/** Big two-tone paragraph under the top bar: `lead` in ink, `rest` in muted gray */
export const intro = {
  lead: "I'm a designer who codes. I design and build Arabic-first web and mobile products,",
  rest: "from bilingual media platforms to fitness apps, for brands in Iraq and Turkey.",
};

export const profile = {
  emailLabel: "Email",
  homeLabel: "ABDSIGN home",
};

export const selectedWork = {
  eyebrow: "Selected work",
  title: "Recent projects",
  viewAll: { label: "View all work", href: "#topics" },
};

export const about = {
  eyebrow: "About",
  /** Optional phrase from `text` shown with the blue highlight. Must match exactly. */
  highlight: "a designer who codes",
  text: "I'm a designer who codes. I've worked across product design, branding and e-commerce for brands in Iraq and Turkey — from bilingual media platforms to fitness apps. I care about interfaces that work just as well in Arabic as in English.",
};

export const topicsSection = {
  eyebrow: "Topics",
  title: "What I work on",
  emptyLabel: "Coming soon",
};

export const experience = {
  eyebrow: "Experience",
  title: "Where I've worked",
  items: [
    { period: "2026 — Present", role: "Head of E-commerce & Marketing", company: "DR.TAGY Cosmetics" },
    {
      period: "2026",
      role: "UI/UX Designer & Frontend Developer",
      company: "Iraqi Media Network (Al Iraqiya)",
    },
    { period: "2023 — 2025", role: "Head of IT & Translator", company: "Maderaa" },
    { period: "2022 — 2023", role: "Senior Graphic Designer", company: "Distinct House" },
    { period: "2021 — 2022", role: "Senior Graphic Designer", company: "Global Tresor" },
    { period: "2018 — 2020", role: "PR Officer & Translator", company: "Iraqi Elite Association" },
  ],
};

export const topicPage = {
  back: "Back",
  backHref: "/#topics",
  emptyTitle: "Projects coming soon",
  emptyText:
    "I'm putting together case studies for this topic. In the meantime, have a look at my selected work.",
  emptyCta: { label: "Browse other topics", href: "/#topics" },
};

export const caseStudyPage = {
  backTo: "Back to",
  meta: { role: "Role", year: "Year", tools: "Tools", platform: "Platform" },
  visitWebsite: "Visit website",
  viewAppStore: "View on App Store",
  sections: {
    overview: "Overview",
    challenge: "The challenge",
    whatIDid: "What I did",
    result: "Result",
    gallery: "Gallery",
  },
  imageLabel: "Image",
  openImage: "Open image",
  closeImage: "Close",
  previousImage: "Previous image",
  nextImage: "Next image",
  nextProject: "Next project",
};

/** Small labels reused across components */
export const ui = {
  viewCaseStudy: "View case study",
  launchingSoon: "Launching soon",
  comingSoon: "Coming soon",
  project: "project",
  projects: "projects",
};

export const projectCount = (n: number) =>
  n === 0 ? ui.comingSoon : `${n} ${n === 1 ? ui.project : ui.projects}`;

export const contact = {
  title: "Let's build something together.",
  emailCta: "Email me",
};
