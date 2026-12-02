import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import PageShell from "@/components/PageShell";
import ProjectChips from "@/components/ProjectChips";
import ProjectCover from "@/components/ProjectCover";
import { getProject, projects } from "@/content/projects";

// One static page per case study at build time
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <PageShell title={project.title}>
      <ProjectChips project={project} />
      <p className="max-w-2xl text-lg text-muted">
        {project.summary}
        {project.year && <span className="text-ink"> · {project.year}</span>}
      </p>
      {(project.liveUrl || project.appStoreUrl) && (
        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit website
            </Button>
          )}
          {project.appStoreUrl && (
            <Button href={project.appStoreUrl} variant="secondary" target="_blank" rel="noopener noreferrer" arrow>
              View on the App Store
            </Button>
          )}
        </div>
      )}
      <ProjectCover
        project={project}
        sizes="(min-width: 1200px) 1140px, 100vw"
        priority
        className="mt-6 aspect-[16/10] rounded-3xl"
      />
      <p className="pt-4 text-muted">Full case study coming soon.</p>
      <p className="pt-4">
        <Link href="/#work" className="font-medium underline underline-offset-4">
          ← Back to work
        </Link>
      </p>
    </PageShell>
  );
}
