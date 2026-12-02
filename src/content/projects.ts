// Projects and topics. Cover images live in public/images/projects/[slug].jpg.
// If a cover file is missing, the site shows a placeholder card instead.

export type Topic = {
  slug: string;
  title: string;
  description: string;
  /** Hide this topic's folder on the homepage (its /topics page still exists) */
  hidden?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  topics: Topic["slug"][];
  summary: string;
  year?: number;
  featured?: boolean;
  /** Concept / self-initiated work, shown with a "Concept" chip */
  concept?: boolean;
  liveUrl?: string;
  appStoreUrl?: string;
};

export const topics: Topic[] = [
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description: "Product interfaces for web and mobile, designed Arabic-first.",
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    description: "Building those interfaces in Next.js, TypeScript and Tailwind.",
  },
  {
    slug: "branding",
    title: "Branding",
    description: "Identities, logos and the systems that keep a brand consistent.",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    description: "Print, packaging and visual communication.",
  },
  {
    slug: "social-media-design",
    title: "Social Media Design",
    description: "Campaign visuals and content made for the feed.",
  },
  {
    slug: "e-commerce-marketing",
    title: "E-commerce & Marketing",
    description: "Online stores, product pages and the marketing behind them.",
  },
];

export const projects: Project[] = [
  {
    slug: "al-iraqiya",
    title: "Al Iraqiya — News & Sports Platform",
    topics: ["ui-ux-design", "frontend-development"],
    summary:
      "Bilingual Arabic/English media platform with full RTL/LTR support, editorial interfaces and admin panels, built with Next.js, TypeScript and Tailwind.",
    year: 2026,
    featured: true,
  },
  {
    slug: "river-gym",
    title: "River Gym App",
    topics: ["ui-ux-design"],
    summary: "Fitness app design, live on the App Store.",
    featured: true,
    appStoreUrl: undefined, // TODO: add App Store URL
  },
  {
    slug: "lee-gym",
    title: "Lee Gym App",
    topics: ["ui-ux-design"],
    summary: "Fitness & wellness app design, live on the App Store.",
    appStoreUrl: undefined, // TODO: add App Store URL
  },
  {
    slug: "drtagy",
    title: "DR.TAGY Website",
    topics: ["frontend-development", "e-commerce-marketing"],
    summary: "E-commerce website for DR.TAGY Cosmetics.",
    featured: true,
    liveUrl: "https://drtagy.com",
  },
  {
    slug: "pulse-tracker",
    title: "Pulse Tracker",
    topics: ["ui-ux-design"],
    summary: "Concept app design.", // TODO: write a one-line summary
    concept: true,
  },
  {
    slug: "insightflow",
    title: "InsightFlow",
    topics: ["ui-ux-design"],
    summary: "Concept app design.", // TODO: write a one-line summary
    concept: true,
  },
  {
    slug: "vendora-wallet",
    title: "Vendora Wallet",
    topics: ["ui-ux-design"],
    summary: "Concept app design.", // TODO: write a one-line summary
    concept: true,
  },
];

export const coverPath = (slug: string) => `/images/projects/${slug}.jpg`;

/** Topics shown as folders on the homepage */
export const visibleTopics = topics.filter((t) => !t.hidden);

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getProjectsByTopic = (slug: string) =>
  projects.filter((p) => p.topics.includes(slug));
export const featuredProjects = projects.filter((p) => p.featured);
