import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getProjectsByTopic, getTopic, topics } from "@/content/projects";

// One static page per topic at build time
export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export default async function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const related = getProjectsByTopic(slug);

  return (
    <PageShell title={topic.title}>
      <p>{topic.summary}</p>
      <h2 className="pt-4 text-xl font-semibold">Case studies</h2>
      {related.length ? (
        <ul className="list-disc pl-6">
          {related.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="underline">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No case studies yet.</p>
      )}
      <p className="pt-4">
        <Link href="/" className="underline">
          ← Back home
        </Link>
      </p>
    </PageShell>
  );
}
