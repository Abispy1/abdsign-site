import Reveal from "@/components/Reveal";
import TopicFolder, { type FolderPreview, type FolderTheme } from "@/components/dashboard/TopicFolder";
import { getProjectsByTopic, visibleTopics } from "@/content/projects";
import { projectCount, topicsSection } from "@/content/site";
import { getCover } from "@/lib/covers";

const lightOutline = "rgb(0 87 255 / 0.28)";

// Brand blue family, in topic order. Laid out so 3- and 2-column grids both mix tones.
const themes: FolderTheme[] = [
  { back: "#0046CC", front: "#0057FF", text: "light" }, // brand
  { back: "#283350", front: "#0C1224", text: "light" }, // navy
  { back: "#ADC8F5", front: "#D3E3FD", text: "dark", outline: lightOutline }, // soft blue
  { back: "#1A4FD0", front: "#2563F0", text: "light" }, // mid blue
  { back: "#8FB3F8", front: "#B4CEFF", text: "dark", outline: lightOutline }, // light blue
  { back: "#283350", front: "#0C1224", text: "light" }, // navy
];

/**
 * Desktop columns for n folders: up to 3 in one row, otherwise 2 rows
 * (6 → 3×2, 5 → 3+2, 4 → 2×2, 3 → 3×1, 2 → 2×1, 1 → 1).
 */
const desktopCols = (n: number) => (n <= 3 ? n : Math.ceil(n / 2));

/**
 * Grid of topic folders (topics with `hidden: true` are skipped).
 * On "fit" screens the grid fills the leftover height; each cell is a size container
 * and the folder takes the largest 5:4 box that fits it, so nothing overflows.
 */
export default function TopicFolders() {
  const n = visibleTopics.length;
  const cols = desktopCols(n);
  const gridVars = {
    "--cols": cols,
    "--rows": Math.ceil(n / cols),
    "--mcols": Math.min(2, n),
  } as React.CSSProperties;

  return (
    <section
      id="topics"
      aria-label={topicsSection.title}
      className="scroll-mt-20 pb-10 lg:scroll-mt-6 fit:min-h-0 fit:flex-1 fit:pb-0"
    >
      <ul
        style={gridVars}
        className="grid grid-cols-[repeat(var(--mcols),minmax(0,1fr))] gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] fit:h-full fit:grid-rows-[repeat(var(--rows),minmax(0,1fr))] fit:gap-x-5 fit:gap-y-[clamp(0.75rem,2.4vh,1.5rem)]"
      >
        {visibleTopics.map((topic, i) => {
          const projects = getProjectsByTopic(topic.slug);
          // 2–3 preview cards: project covers first, then grid placeholders
          const previews: FolderPreview[] = projects
            .slice(0, 3)
            .map((p) => ({ src: getCover(p.slug) }));
          while (previews.length < 2) previews.push({ src: null });

          return (
            <li key={topic.slug} className="fit:min-h-0 fit:[container-type:size]">
              <Reveal
                delay={(i % 3) * 0.06}
                className="fit:flex fit:size-full fit:items-center fit:justify-center"
              >
                <TopicFolder
                  href={`/topics/${topic.slug}`}
                  title={topic.title}
                  countLabel={projectCount(projects.length)}
                  previews={previews}
                  theme={themes[i % themes.length]}
                  className="w-full fit:w-[min(100cqw,calc(100cqh*1.25))]"
                />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
