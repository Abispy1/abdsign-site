// All homepage text lives here. Edit freely; components read from this file.

import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";

/** Projects whose case study has an App Store link (updates by itself) */
const liveAppCount = projects.filter((p) => caseStudies[p.slug]?.appStoreUrl).length;

export const site = {
  name: "Abdullah Al-Azzawi",
  url: "https://abdsignworks.com",
  jobTitle: "UI/UX Designer & Frontend Developer",
  title: "Abdullah Al-Azzawi — UI/UX Designer & Frontend Developer",
  description:
    "UI/UX designer & frontend developer based in Baghdad. I design and build Arabic-first web and mobile products.",
  email: "contact@abdsignworks.com",
  location: "Based in Baghdad, Iraq · Working worldwide",
  city: "Baghdad",
  country: "Iraq",
  whatsapp: { display: "+964 781 860 9575", href: "https://wa.me/9647818609575" },
  timeZone: "Asia/Baghdad",
  cv: {
    href: "/Abdullah-Al-Azzawi-CV.pdf",
    label: "Download CV",
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/abdsignworks", handle: "@abdsignworks" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abdullah-al-azzawi-235a56221",
      handle: "Abdullah Al-Azzawi",
    },
    { label: "GitHub", href: "https://github.com/Abispy1", handle: "Abispy1" },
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

/** Per-page SEO descriptions (each page gets its own) */
export const seo = {
  ogImageAlt: "ABDSIGN® — Abdullah Al-Azzawi, UI/UX Designer & Frontend Developer · Baghdad",
  contact:
    "Get in touch with Abdullah Al-Azzawi, a UI/UX designer and frontend developer in Baghdad — by email, WhatsApp or LinkedIn.",
  freeKits:
    "Free resources for designers and developers from ABDSIGN®: an Arabic type guide, RTL and website checklists, and animation code. Comment the keyword on Instagram to get them.",
  topic: (title: string, description: string) =>
    `${title} work by Abdullah Al-Azzawi. ${description}`,
  styleguide: "Internal styleguide for the ABDSIGN® design system.",
  certifications:
    "Abdullah Al-Azzawi's verified HackerRank certifications: Software Engineer, Frontend Developer (React), JavaScript, Problem Solving, CSS, Java and C#.",
  notFound: "This page doesn't exist.",
};

export const contactPage = {
  title: "Contact",
  heading: "Let's work together",
  intro: "Tell me about your project and I'll get back to you.",
  emailLabel: "Email",
  whatsappLabel: "WhatsApp",
  copy: "Copy",
  copied: "Copied",
  copyEmailLabel: "Copy email address",
  copiedAnnouncement: "Email address copied",
};

export const freeKitsPage = {
  title: "Free Kits",
  heading: "Free Kits",
  intro:
    "Free resources for designers and developers. Comment the keyword on Instagram and I'll send it to you in DMs.",
  keywordLabel: "Comment this keyword",
  copy: "Copy",
  copied: "Copied",
  copyKeywordLabel: (keyword: string) => `Copy keyword ${keyword}`,
  copiedAnnouncement: (keyword: string) => `Keyword ${keyword} copied`,
  instagramCta: "Comment it on Instagram",
  downloadCta: "Download free",
  emptyTitle: "New kits coming soon",
  emptyText: "I'm preparing the first kits. Check back soon.",
};

export const certificationsPage = {
  title: "Certifications",
  heading: "Certifications",
  intro: "Verified certifications from HackerRank.",
  verify: "Verify on HackerRank",
  openImage: "Open certificate",
  imageAlt: (title: string) => `${title} certificate from HackerRank`,
};

export const notFoundPage = {
  title: "Page not found",
  heading: "This page doesn't exist",
  text: "The link may be old or mistyped. Here are two good places to go instead.",
  home: { label: "Go home", href: "/" },
  work: { label: "See my work", href: "/#topics" },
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
