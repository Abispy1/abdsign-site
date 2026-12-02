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
 * Desktop columns for n visible folders:
 * ≤3 → one row · 4 → 2×2 · 5 → 3 columns (3 on top, 2 below) · 6 → 3×2 · more → 2 rows.
 */
const desktopCols = (n: number) => {
  if (n <= 3) return n;
  if (n === 4) return 2;
  if (n === 5 || n === 6) return 3;
  return Math.ceil(n / 2);
};

/**
 * Grid of topic folders. Hidden topics and topics with no projects are skipped (visibleTopics).
 *
 * Desktop one-screen ("fit"): folders are small fixed-size icons, clamp(180px, 14vw, 250px)
 * wide, centered vertically in the leftover space. Columns are spread with space-between:
 * the first starts at the intro's left edge (8px, same as the intro's padding) and the last
 * ends at the Download CV button's right edge (28px, the top bar's inner padding).
 * Mobile: 2 columns of full-width folders.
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
      className="scroll-mt-20 pb-10 lg:scroll-mt-6 fit:flex fit:min-h-0 fit:flex-1 fit:flex-col fit:justify-center fit:pr-7 fit:pl-2 fit:pb-0"
    >
      <ul
        style={gridVars}
        className="grid grid-cols-[repeat(var(--mcols),minmax(0,1fr))] gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] fit:[--folder-w:clamp(180px,14vw,250px)] fit:grid-cols-[repeat(var(--cols),auto)] fit:justify-between fit:gap-x-4 fit:gap-y-12"
      >
        {visibleTopics.map((topic, i) => {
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
                  className="w-full fit:w-(--folder-w)"
                />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
