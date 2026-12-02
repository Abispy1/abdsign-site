import Container from "@/components/Container";
import Wordmark from "@/components/Wordmark";

const email = "contact@abdsignworks.com";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/abdsignworks" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdullah-al-azzawi-235a56221" },
  { label: "GitHub", href: "https://github.com/Abispy1" },
];

const linkClass =
  "text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand";

export default function SiteFooter() {
  // Static export: the year is set at build time, so it updates on every deploy
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink/10 bg-surface/70">
      <Container className="grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-4">
          <Wordmark size="md" />
          <p className="text-muted">Based in Baghdad, Iraq · Working worldwide</p>
          <a href={`mailto:${email}`} className={`inline-block text-h4 ${linkClass}`}>
            {email}
          </a>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => {
            const external = s.href.startsWith("http");
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  className={linkClass}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>

      <Container className="border-t border-ink/10 py-6">
        <p className="text-sm text-muted">© {year} ABDSIGN®</p>
      </Container>
    </footer>
  );
}
