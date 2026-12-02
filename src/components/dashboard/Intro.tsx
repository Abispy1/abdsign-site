import Reveal from "@/components/Reveal";
import { intro } from "@/content/site";

/** Big two-tone paragraph: lead in ink, the rest in muted gray */
export default function Intro() {
  return (
    <section aria-label="Introduction" className="px-1 py-12 md:py-16 lg:px-2">
      <Reveal>
        <p className="max-w-[46rem] text-[clamp(1.75rem,1.05rem+2.2vw,3rem)] leading-[1.18] font-medium tracking-[-0.02em]">
          <span className="text-ink">{intro.lead}</span>{" "}
          <span className="text-muted">{intro.rest}</span>
        </p>
      </Reveal>
    </section>
  );
}
