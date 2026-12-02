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
  featured?: boolean;
  /** Not live yet: shows a "Launching soon" chip and never a "Visit website" button */
  launchingSoon?: boolean;
  /** App icon (e.g. /images/projects/river-gym-icon.png). Shown only in the homepage folder
   *  previews, as an iOS-style icon; covers are used everywhere else. */
  icon?: string;
};
// Year, role, tools and live / App Store links live in src/content/case-studies.ts

// Order here = folder order on the homepage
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
    slug: "e-commerce-marketing",
    title: "E-commerce & Marketing",
    description: "Online stores, product pages and the marketing behind them.",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    hidden: true,
    description: "Posters and visual communication.",
  },
  {
    slug: "social-media-design",
    title: "Social Media Design",
    description: "Campaign visuals and content made for the feed.",
  },
  {
    slug: "branding",
    title: "Branding",
    hidden: true,
    description: "Identities, logos and the systems that keep a brand consistent.",
  },
];

export const projects: Project[] = [
  {
    slug: "al-iraqiya",
    title: "Al Iraqiya — News & Sports Platform",
    topics: ["ui-ux-design", "frontend-development"],
    summary:
      "Bilingual Arabic/English media platform with full RTL/LTR support, editorial interfaces and admin panels, built with Next.js, TypeScript and Tailwind.",
    featured: true,
    launchingSoon: true,
  },
  {
    slug: "river-gym",
    title: "The River Health Club",
    topics: ["ui-ux-design"],
    summary: "Fitness app design, live on the App Store.",
    featured: true,
    icon: "/images/projects/river-gym-icon.png",
  },
  {
    slug: "lee-gym",
    title: "Le Fitness Center",
    topics: ["ui-ux-design"],
    summary: "Fitness & wellness app design, live on the App Store.",
    icon: "/images/projects/lee-gym-icon.png",
  },
  {
    slug: "dora-poultry",
    title: "Dora Poultry",
    topics: ["ui-ux-design"],
    summary: "Product catalog and WhatsApp ordering app",
    icon: "/images/projects/dora-poultry-icon.png",
  },
  {
    slug: "drtagy",
    title: "DR.TAGY Website",
    topics: ["frontend-development", "e-commerce-marketing", "ui-ux-design"],
    summary: "E-commerce website for DR.TAGY Cosmetics.",
    featured: true,
  },
  // Order matters: the first projects in a topic provide the cover previews in its homepage folder
  {
    slug: "itqan-education",
    title: "Itqan Education",
    topics: ["social-media-design"],
    summary: "Arabic Instagram campaign for studying at Turkish universities.",
  },
  {
    slug: "tamencom",
    title: "Tamencom",
    topics: ["social-media-design"],
    summary: "Arabic social media for health insurance offers.",
  },
  {
    slug: "coffee-shop",
    title: "Coffee Shop",
    topics: ["social-media-design"],
    summary: "Instagram content for a coffee shop.",
  },
  {
    slug: "itqan-sigorta",
    title: "Itqan Sigorta",
    topics: ["social-media-design"],
    summary: "Turkish Instagram grid for an insurance agency.",
  },
  {
    slug: "tresor-global",
    title: "Tresor Global",
    topics: ["social-media-design"],
    summary: "Bilingual social media for an Istanbul real estate developer.",
  },
  {
    slug: "albayt-almomayaz",
    title: "Albayt Almomayaz",
    topics: ["social-media-design"],
    summary: "Arabic social media for a real estate company in Istanbul.",
  },
];

export const coverPath = (slug: string) => `/images/projects/${slug}.jpg`;

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getProjectsByTopic = (slug: string) =>
  projects.filter((p) => p.topics.includes(slug));
export const featuredProjects = projects.filter((p) => p.featured);

/**
 * Topics shown as folders on the homepage: not `hidden`, and with at least one project.
 * Empty topics (e.g. Graphic Design) appear on their own once a project uses them.
 */
export const visibleTopics = topics.filter(
  (t) => !t.hidden && getProjectsByTopic(t.slug).length > 0,
);

/** The project after this one in the list (wraps around to the first) */
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
