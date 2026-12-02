import Reveal from "@/components/Reveal";
import { intro } from "@/content/site";

/**
 * Two-tone paragraph: lead in ink, the rest in muted gray.
 * Mobile: ~22–32px. Desktop one-screen: 20–26px, up to 92% of the column, line-height 1.35.
 */
export default function Intro() {
  return (
    <section
      aria-label="Introduction"
      className="px-1 py-10 lg:px-2 fit:shrink-0 fit:py-[clamp(0.75rem,3.2vh,2.25rem)]"
    >
      <Reveal>
        <p className="max-w-[54rem] text-[clamp(1.375rem,min(1.6vw,3.2vh)+0.5rem,2rem)] leading-[1.25] font-medium tracking-[-0.015em] fit:max-w-[92%] fit:text-[clamp(20px,1.6vw,26px)] fit:leading-[1.35] fit:tracking-[-0.01em]">
          <span className="text-ink">{intro.lead}</span>{" "}
          <span className="text-muted">{intro.rest}</span>
        </p>
      </Reveal>
    </section>
  );
}
