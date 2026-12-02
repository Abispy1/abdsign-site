import Link from "next/link";
import PageShell from "@/components/PageShell";
import { projects, topics } from "@/content/projects";

export default function Home() {
  return (
    <PageShell title="Home">
      <p>Placeholder home page.</p>

      <h2 className="pt-4 text-xl font-semibold">Topics</h2>
      <ul className="list-disc pl-6">
        {topics.map((t) => (
          <li key={t.slug}>
            <Link href={`/topics/${t.slug}`} className="underline">
              {t.title}
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="pt-4 text-xl font-semibold">Work</h2>
      <ul className="list-disc pl-6">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
