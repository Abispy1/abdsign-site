import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TopicFolder, { type FolderPreview, type FolderTheme } from "@/components/dashboard/TopicFolder";
import { getProjectsByTopic, topics } from "@/content/projects";
import { projectCount, topicsSection } from "@/content/site";
import { getCover } from "@/lib/covers";

// Brand blue family, in topic order. Laid out so 3- and 2-column grids both mix tones.
const themes: FolderTheme[] = [
  { back: "#0046CC", front: "#0057FF", text: "light" }, // brand
  { back: "#283350", front: "#0C1224", text: "light" }, // navy
  { back: "#C3D8F7", front: "#E0ECFC", text: "dark" }, // brand-soft
  { back: "#1A4FD0", front: "#2563F0", text: "light" }, // mid blue
  { back: "#9DBDFB", front: "#BCD3FF", text: "dark" }, // light blue
  { back: "#283350", front: "#0C1224", text: "light" }, // navy
];

export default function TopicFolders() {
  return (
    <section id="topics" aria-labelledby="topics-title" className="scroll-mt-20 py-10 md:py-14 lg:scroll-mt-6">
      <Reveal>
        <SectionHeading eyebrow={topicsSection.eyebrow} title={topicsSection.title} id="topics-title" />
      </Reveal>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-3">
        {topics.map((topic, i) => {
          const projects = getProjectsByTopic(topic.slug);
          // 2–3 preview cards: project covers first, then grid placeholders
          const previews: FolderPreview[] = projects
            .slice(0, 3)
            .map((p) => ({ src: getCover(p.slug) }));
          while (previews.length < 2) previews.push({ src: null });

          return (
            <li key={topic.slug}>
              <Reveal delay={(i % 3) * 0.06}>
                <TopicFolder
                  href={`/topics/${topic.slug}`}
                  title={topic.title}
                  countLabel={projectCount(projects.length)}
                  previews={previews}
                  theme={themes[i % themes.length]}
                />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
