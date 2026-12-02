import type { Metadata } from "next";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Chip from "@/components/Chip";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Wordmark from "@/components/Wordmark";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Styleguide", description: seo.styleguide, path: "/styleguide" }),
  robots: { index: false, follow: false },
};

const colors = [
  { name: "brand", hex: "#0057FF", note: "Primary blue" },
  { name: "brand-soft", hex: "#E0ECFC", note: "Light blue highlight" },
  { name: "bg", hex: "#F8F8F8", note: "Page background" },
  { name: "surface", hex: "#FFFFFF", note: "Cards" },
  { name: "ink", hex: "#2F3B4D", note: "Main text" },
  { name: "navy", hex: "#0C1224", note: "Dark accents" },
  { name: "muted", hex: "#67707D", note: "Secondary text (ink ~72%)" },
];

const typeScale = [
  { label: "h1", className: "text-h1", sample: "Design that ships" },
  { label: "h2", className: "text-h2", sample: "Selected work" },
  { label: "h3", className: "text-h3", sample: "Brand identity system" },
  { label: "h4", className: "text-h4", sample: "Project overview" },
  {
    label: "body",
    className: "text-base",
    sample:
      "Body text is set in Jost at 16px with relaxed line height so longer case study paragraphs stay easy to read.",
  },
  { label: "small", className: "text-sm text-muted", sample: "Small text for captions and meta details." },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-6 border-t border-ink/10 pt-10">
      <h2 className="text-h3">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <main className="flex-1 py-16">
      <Container className="space-y-16">
        <header className="space-y-3">
          <Chip tone="neutral">Internal</Chip>
          <h1 className="text-h1">Styleguide</h1>
          <p className="max-w-xl text-muted">
            Design tokens and shared components for the ABDSIGN® site. This page is not linked
            in the navigation.
          </p>
        </header>

        <Section title="Wordmark">
          <div className="flex flex-wrap items-end gap-x-12 gap-y-8">
            {(["sm", "md", "lg"] as const).map((size) => (
              <div key={size} className="space-y-3">
                <Wordmark size={size} />
                <p className="text-sm text-muted">size=&quot;{size}&quot;</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Colors">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {colors.map((c) => (
              <li key={c.name}>
                <Card className="overflow-hidden">
                  <div
                    className="h-20 border-b border-ink/10"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="space-y-0.5 p-4">
                    <p className="font-medium">{c.name}</p>
                    <p className="font-mono text-sm">{c.hex}</p>
                    <p className="text-sm text-muted">{c.note}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Type scale">
          <div className="space-y-6">
            {typeScale.map((t) => (
              <div
                key={t.label}
                className="grid gap-2 sm:grid-cols-[5rem_1fr] sm:items-baseline"
              >
                <span className="font-mono text-sm text-muted">{t.label}</span>
                <p className={t.className}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Buttons">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Primary small</Button>
              <Button size="sm" variant="secondary">
                Secondary small
              </Button>
              <Button size="sm" variant="ghost">
                Ghost small
              </Button>
              <Button variant="secondary" arrow>
                Secondary with arrow
              </Button>
              <Button disabled>Disabled</Button>
            </div>
            <p className="text-sm text-muted">Press Tab to check the focus ring.</p>
          </div>
        </Section>

        <Section title="Card + chip">
          <Card className="max-w-md p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap gap-2">
              <Chip>Branding</Chip>
              <Chip tone="neutral">2026</Chip>
            </div>
            <h3 className="text-h3">Sample case study</h3>
            <p className="mt-2 text-muted">
              A short summary of the project goes here, two lines at most.
            </p>
            <Button variant="ghost" size="sm" arrow className="mt-6 -ml-4">
              View case study
            </Button>
          </Card>
        </Section>

        <Section title="Reveal">
          <p className="text-muted">
            Each card fades up as it scrolls into view. With reduced motion on, only the fade runs.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Reveal key={i} delay={i * 0.12}>
                <Card className="p-6">
                  <p className="text-h4">Reveal {i + 1}</p>
                  <p className="text-sm text-muted">delay {i * 0.12}s</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
      </Container>
    </main>
  );
}
