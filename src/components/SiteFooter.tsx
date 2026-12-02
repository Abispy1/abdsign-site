import Container from "@/components/Container";
import Wordmark from "@/components/Wordmark";
import { site } from "@/content/site";

const linkClass =
  "text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand";

export default function SiteFooter() {
  // Static export: the year is set at build time, so it updates on every deploy
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-ink/10 bg-surface/70">
      <Container className="grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-4">
          <Wordmark size="md" />
          <p className="text-muted">{site.location}</p>
          <a
            href={`mailto:${site.email}`}
            className={`inline-block text-h4 [overflow-wrap:anywhere] ${linkClass}`}
          >
            {site.email}
          </a>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="border-t border-ink/10 py-6">
        <p className="text-sm text-muted">© {year} ABDSIGN®</p>
      </Container>
    </footer>
  );
}
