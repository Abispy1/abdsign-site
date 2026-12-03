// Projects and topics. Cover images live in public/images/projects/[slug].jpg.
// If a cover file is missing, the site shows a placeholder card instead.

import { certifications } from "@/content/certifications";
import { freeKits } from "@/content/free-kits";

/**
 * One image in a homepage folder preview:
 * - "icon": a full-bleed app icon, shown as an iOS-style rounded square
 * - "tile": a tool logo, centered on a white rounded-square tile (same shape as icons)
 * - "app": an icon file that is already a finished app icon (e.g. Adobe's rounded squares),
 *   shown exactly as it is, with only a soft shadow
 * - "card": a photo/screenshot, shown as a 4:3 card
 */
export type PreviewItem = { src: string; kind: "icon" | "tile" | "app" | "card" };

export type Topic = {
  slug: string;
  title: string;
  description: string;
  /** Hide this topic: no homepage folder and no /topics page */
  hidden?: boolean;
  /** Custom folder preview (up to 3). Without it the folder previews the topic's projects. */
  preview?: PreviewItem[];
  /** Folder links here instead of /topics/[slug] (and no /topics page is generated) */
  href?: string;
  /** Label under the folder name, instead of the project count */
  countLabel?: string;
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
    preview: [
      { src: "/images/projects/river-gym-icon.png", kind: "icon" },
      { src: "/images/projects/lee-gym-icon.png", kind: "icon" },
      { src: "/images/projects/dora-poultry-icon.png", kind: "icon" },
    ],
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
    preview: [
      { src: "/images/tools/shopify.svg", kind: "tile" },
      { src: "/images/tools/meta.svg", kind: "tile" },
      { src: "/images/projects/drtagy-icon.png", kind: "icon" },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    description: "Instagram posts, social media and campaign visuals.",
    preview: [
      { src: "/images/tools/photoshop.svg", kind: "app" },
      { src: "/images/tools/illustrator.svg", kind: "app" },
      { src: "/images/tools/figma-app-icon.svg", kind: "app" },
    ],
  },
  {
    slug: "free-kits",
    title: "Free Kits",
    description: "Free resources for designers and developers.",
    href: "/free-kits",
    countLabel: `${freeKits.length} free ${freeKits.length === 1 ? "kit" : "kits"}`,
    preview: [
      { src: "/images/kits/arabic-design-kit.jpg", kind: "card" },
      { src: "/images/kits/bounce-code.jpg", kind: "card" },
      { src: "/images/kits/rtl-checklist.jpg", kind: "card" },
    ],
  },
  {
    slug: "certifications",
    title: "Certifications",
    description: "Verified certifications from HackerRank.",
    href: "/certifications",
    countLabel: `${certifications.length} ${certifications.length === 1 ? "certificate" : "certificates"}`,
    preview: [
      { src: "/images/certificates/software-engineer.jpg", kind: "card" },
      { src: "/images/certificates/frontend-developer-react.jpg", kind: "card" },
      { src: "/images/certificates/javascript-intermediate.jpg", kind: "card" },
    ],
  },
  // Merged into Graphic Design; /topics/social-media-design redirects there (public/_redirects)
  {
    slug: "social-media-design",
    title: "Social Media Design",
    hidden: true,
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
    icon: "/images/projects/al-iraqiya-icon.png",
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
    icon: "/images/projects/drtagy-icon.png",
  },
  {
    slug: "drtagy-instagram",
    title: "DR.TAGY — Instagram Posts",
    topics: ["graphic-design"],
    summary: "Instagram carousels and stories for DR.TAGY's Eyeluxe lash serum.",
  },
  // Order matters: the first projects in a topic provide the cover previews in its homepage folder
  {
    slug: "itqan-education",
    title: "Itqan Education",
    topics: ["graphic-design"],
    summary: "Arabic Instagram campaign for studying at Turkish universities.",
  },
  {
    slug: "tamencom",
    title: "Tamencom",
    topics: ["graphic-design"],
    summary: "Arabic social media for health insurance offers.",
  },
  {
    slug: "coffee-shop",
    title: "Coffee Shop",
    topics: ["graphic-design"],
    summary: "Instagram content for a coffee shop.",
  },
  {
    slug: "itqan-sigorta",
    title: "Itqan Sigorta",
    topics: ["graphic-design"],
    summary: "Turkish Instagram grid for an insurance agency.",
  },
  {
    slug: "tresor-global",
    title: "Tresor Global",
    topics: ["graphic-design"],
    summary: "Bilingual social media for an Istanbul real estate developer.",
  },
  {
    slug: "albayt-almomayaz",
    title: "Albayt Almomayaz",
    topics: ["graphic-design"],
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
 * Topics shown as folders on the homepage: not `hidden`, and with something to show —
 * at least one project, or their own page (`href`, e.g. Certifications).
 * Empty topics appear on their own once a project uses them.
 */
export const visibleTopics = topics.filter(
  (t) => !t.hidden && (t.href || getProjectsByTopic(t.slug).length > 0),
);

/** Topics that get a /topics/[slug] page: not hidden, and not a folder with its own href */
export const topicPages = topics.filter((t) => !t.href && !t.hidden);

/** The project after this one in the list (wraps around to the first) */
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
