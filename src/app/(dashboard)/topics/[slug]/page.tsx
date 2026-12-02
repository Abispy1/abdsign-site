import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import Card from "@/components/Card";
import DashboardShell from "@/components/dashboard/DashboardShell";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { getProjectsByTopic, getTopic, topicPages } from "@/content/projects";
import { projectCount, seo, topicPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

// One static page per topic at build time
export function generateStaticParams() {
  return topicPages.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic || topic.href) return {};
  return pageMetadata({
    title: topic.title,
    description: seo.topic(topic.title, topic.description),
    path: `/topics/${topic.slug}`,
    // Topics with no projects are just a "coming soon" card: keep them out of search
    noindex: getProjectsByTopic(topic.slug).length === 0,
  });
}

export default async function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic || topic.href) notFound();

  const related = getProjectsByTopic(slug);

  return (
    <DashboardShell>
      <div className="px-1 pt-4 pb-10 lg:px-2 lg:pt-10">
        <Link
          href={topicPage.backHref}
          className="group inline-flex items-center gap-2 rounded-full text-sm font-medium text-muted transition-colors hover:text-brand"
        >
          <span
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
          >
            ←
          </span>
          {topicPage.back}
        </Link>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h1 className="text-h1">{topic.title}</h1>
          <p className="pb-2 text-sm font-medium text-muted">{projectCount(related.length)}</p>
        </div>
        <p className="mt-4 max-w-2xl text-lg text-muted">{topic.description}</p>
      </div>

      {related.length ? (
        <ul className="grid gap-6 md:grid-cols-2">
          {related.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <ProjectCard project={p} fromTopic={topic.slug} />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <Card className="px-6 py-12 text-center sm:px-12 md:py-16">
          <p className="text-h3">{topicPage.emptyTitle}</p>
          <p className="mx-auto mt-3 max-w-md text-muted">{topicPage.emptyText}</p>
          <Button href={topicPage.emptyCta.href} variant="secondary" arrow className="mt-8">
            {topicPage.emptyCta.label}
          </Button>
        </Card>
      )}
    </DashboardShell>
  );
}
