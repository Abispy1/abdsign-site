// Certifications shown on /certifications (and counted on the homepage folder).
// Images: public/images/certificates/<slug>.jpg. All verified on HackerRank.

export type Certification = {
  slug: string;
  title: string;
  type: "Role certification" | "Skill certification";
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** HackerRank certificate ID, used for the verify link */
  id: string;
};

export const certifications: Certification[] = [
  { slug: "software-engineer", title: "Software Engineer", type: "Role certification", date: "2026-06-02", id: "6F74F04522C0" },
  {
    slug: "frontend-developer-react",
    title: "Frontend Developer (React)",
    type: "Role certification",
    date: "2026-06-02",
    id: "4A49A8DDE73A",
  },
  {
    slug: "problem-solving-intermediate",
    title: "Problem Solving (Intermediate)",
    type: "Skill certification",
    date: "2026-06-03",
    id: "AE7370A4C0CB",
  },
  {
    slug: "javascript-intermediate",
    title: "JavaScript (Intermediate)",
    type: "Skill certification",
    date: "2026-06-03",
    id: "2D15B7F1989C",
  },
  { slug: "css-basic", title: "CSS (Basic)", type: "Skill certification", date: "2026-06-03", id: "BA0834FB4FA3" },
  { slug: "java-basic", title: "Java (Basic)", type: "Skill certification", date: "2026-06-03", id: "5689285CE2F5" },
  { slug: "csharp-basic", title: "C# (Basic)", type: "Skill certification", date: "2026-06-03", id: "F5B36AC7EC9D" },
];

export const certificateImage = (slug: string) => `/images/certificates/${slug}.jpg`;
export const verifyUrl = (id: string) => `https://www.hackerrank.com/certificates/${id.toLowerCase()}`;
