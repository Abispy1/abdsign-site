import Card from "@/components/Card";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/content/site";

/** contained=false drops the Container and uses tighter spacing (dashboard column) */
export default function Experience({ contained = true }: { contained?: boolean }) {
  const Wrap = contained ? Container : "div";
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className={`scroll-mt-20 ${contained ? "py-16 md:py-24" : "py-10 md:py-14 lg:scroll-mt-6"}`}
    >
      <Wrap>
        <Reveal>
          <SectionHeading eyebrow={experience.eyebrow} title={experience.title} id="experience-title" />
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="px-6 py-2 md:px-10">
            <ol className="divide-y divide-ink/10">
              {experience.items.map((item) => (
                <li
                  key={`${item.period}-${item.company}`}
                  className="grid gap-1 py-5 md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-8 md:py-6"
                >
                  <span className="text-sm font-medium tabular-nums text-brand">{item.period}</span>
                  <span className="text-h4 text-ink">{item.role}</span>
                  <span className="text-muted md:text-right">{item.company}</span>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>
      </Wrap>
    </section>
  );
}
