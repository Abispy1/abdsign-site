import Card from "@/components/Card";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { stats } from "@/content/site";

export default function Stats() {
  return (
    <section aria-label="At a glance" className="pb-16 md:pb-24">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <li key={s.label}>
              <Reveal delay={i * 0.08} className="h-full">
                <Card className="h-full p-6 md:p-8">
                  <p className="text-h2 text-ink">
                    {s.number} {s.label.split(" ")[0]}
                  </p>
                  <p className="mt-2 text-muted">
                    {s.detail ?? s.label.split(" ").slice(1).join(" ")}
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
