import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getProject, getTopic, projects } from "@/content/projects";

// One static page per case study at build time
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const topic = getTopic(project.topic);

  return (
    <PageShell title={project.title}>
      <p>{project.summary}</p>
      {topic && (
        <p>
          Topic:{" "}
          <Link href={`/topics/${topic.slug}`} className="underline">
            {topic.title}
          </Link>
        </p>
      )}
      <p className="text-sm opacity-60">Cover image path: {project.coverImage}</p>
      {project.links.length > 0 && (
        <ul className="list-disc pl-6">
          {project.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="pt-4">
        <Link href="/" className="underline">
          ← Back home
        </Link>
      </p>
    </PageShell>
  );
}
