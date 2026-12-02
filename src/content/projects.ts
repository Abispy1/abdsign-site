// Placeholder content. Replace with your real topics and case studies.

export type Topic = {
  slug: string;
  title: string;
  summary: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  topic: Topic["slug"];
  coverImage: string; // path inside /public, e.g. "/images/project-one.jpg"
  summary: string;
  links: ProjectLink[];
};

export const topics: Topic[] = [
  { slug: "branding", title: "Branding", summary: "Placeholder text for the branding topic." },
  { slug: "web-design", title: "Web Design", summary: "Placeholder text for the web design topic." },
  { slug: "motion", title: "Motion", summary: "Placeholder text for the motion topic." },
];

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    topic: "branding",
    coverImage: "/images/project-one.jpg",
    summary: "Short placeholder summary for project one.",
    links: [{ label: "Live site", href: "https://example.com" }],
  },
  {
    slug: "project-two",
    title: "Project Two",
    topic: "web-design",
    coverImage: "/images/project-two.jpg",
    summary: "Short placeholder summary for project two.",
    links: [{ label: "Live site", href: "https://example.com" }],
  },
  {
    slug: "project-three",
    title: "Project Three",
    topic: "motion",
    coverImage: "/images/project-three.jpg",
    summary: "Short placeholder summary for project three.",
    links: [],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getProjectsByTopic = (slug: string) => projects.filter((p) => p.topic === slug);
