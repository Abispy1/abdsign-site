import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getProjectsByTopic, topics } from "@/content/projects";
import { topicsSection } from "@/content/site";

export default function TopicsList() {
  return (
    <section id="topics" aria-labelledby="topics-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={topicsSection.eyebrow} title={topicsSection.title} id="topics-title" />
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="border-b border-ink/10">
            {topics.map((topic) => {
              const count = getProjectsByTopic(topic.slug).length;
              const countLabel =
                count === 0
                  ? topicsSection.emptyLabel
                  : `${count} ${count === 1 ? "project" : "projects"}`;

              return (
                <li key={topic.slug} className="border-t border-ink/10">
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="group -mx-4 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-2xl px-4 py-6 transition-colors duration-200 hover:bg-surface md:-mx-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_8rem_auto] md:px-6 md:py-8"
                  >
                    <span className="text-h3 transition-colors group-hover:text-brand">
                      {topic.title}
                    </span>
                    <span className="col-start-1 row-start-2 text-muted md:col-start-auto md:row-start-auto">
                      {topic.description}
                    </span>
                    <span className="col-start-1 row-start-3 text-sm font-medium text-muted md:col-start-auto md:row-start-auto md:text-right">
                      {countLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="col-start-2 row-span-3 row-start-1 inline-flex size-11 items-center justify-center rounded-full border border-ink/15 text-lg transition-all duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white md:col-start-auto md:row-span-1 md:row-start-auto"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
