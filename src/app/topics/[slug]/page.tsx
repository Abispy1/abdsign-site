import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ProjectCard from "@/components/ProjectCard";
import { getProjectsByTopic, getTopic, topics } from "@/content/projects";

// One static page per topic at build time
export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  return topic ? { title: topic.title, description: topic.description } : {};
}

export default async function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const related = getProjectsByTopic(slug);

  return (
    <PageShell title={topic.title}>
      <p className="max-w-2xl text-lg text-muted">{topic.description}</p>
      {related.length ? (
        <ul className="grid gap-6 pt-6 md:grid-cols-2">
          {related.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="pt-6">Projects coming soon.</p>
      )}
      <p className="pt-8">
        <Link href="/#topics" className="font-medium underline underline-offset-4">
          ← All topics
        </Link>
      </p>
    </PageShell>
  );
}
