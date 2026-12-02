import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";
import Intro from "@/components/dashboard/Intro";
import TopicFolders from "@/components/dashboard/TopicFolders";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

// Structured data for search engines: who this site is about
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.jobTitle,
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: site.country,
  },
  sameAs: site.socials.map((s) => s.href),
};

// One-screen homepage: profile sidebar, top bar, intro and the topic folders.
// Selected work, Experience and Contact components still exist; they're just not rendered here.
export default function Home() {
  return (
    <DashboardShell isHome>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can't close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Intro />
      <TopicFolders />
    </DashboardShell>
  );
}
