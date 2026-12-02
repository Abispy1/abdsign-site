// All homepage text lives here. Edit freely; components read from this file.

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

export const stats = [
  { value: "5 years", label: "in design" },
  { value: "2 apps", label: "live on the App Store" },
  { value: "3 languages", label: "Arabic, English, Turkish" },
];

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

export const contact = {
  title: "Let's build something together.",
  emailCta: "Email me",
};
