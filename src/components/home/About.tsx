import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SelectionHighlight from "@/components/SelectionHighlight";
import { about } from "@/content/site";

export default function About() {
  // Highlight one phrase (set in site.ts) with the brand "selected text" style
  const [before, after] = about.highlight
    ? about.text.split(about.highlight)
    : [about.text, undefined];

  return (
    <section id="about" aria-label={about.eyebrow} className="scroll-mt-20 py-16 md:py-24">
      <Container className="grid gap-6 md:grid-cols-[12rem_1fr] md:gap-12">
        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-[42rem] text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] leading-[1.4] font-normal text-ink">
            {before}
            {after !== undefined && (
              <>
                <SelectionHighlight className="font-medium">{about.highlight}</SelectionHighlight>
                {after}
              </>
            )}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
