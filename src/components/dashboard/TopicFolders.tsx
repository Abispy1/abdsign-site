import Reveal from "@/components/Reveal";
import TopicFolder, { type FolderPreview, type FolderTheme } from "@/components/dashboard/TopicFolder";
import { getProjectsByTopic, visibleTopics } from "@/content/projects";
import { projectCount, selectedWork, topicsSection, ui } from "@/content/site";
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
 * 1–4 → one row · 5 → 3 columns (3 on top, 2 below) · 6 → 3×2 · more → 2 rows.
 */
const desktopCols = (n: number) => {
  if (n <= 4) return n;
  if (n <= 6) return 3;
  return Math.ceil(n / 2);
};

/** Desktop one-screen sizing (see the comment on TopicFolders) */
const FIT = {
  maxWidth: "340px",
  gapX: "32px",
  gapY: "48px",
  labelRow: "40px", // label row (20px) + its bottom margin (20px)
  minSpace: "48px", // breathing room kept above + below the block when height is tight
};

/**
 * Grid of topic folders. Hidden topics and topics with no projects are skipped (visibleTopics).
 *
 * Desktop one-screen ("fit"): the section is a size container that fills the space between
 * the intro and the bottom of the sidebar; the label row + folders are centered in it.
 * Folder width = the smallest of:
 *   – an equal share of the row (32px gaps),
 *   – 340px,
 *   – the largest width whose folders (5:4) still fit the section's height, so nothing scrolls.
 * Columns are that width with space-between: when folders fill the row the gaps are exactly
 * 32px; when they hit 340px the spare width spreads evenly. Either way the first folder starts
 * at the intro's left edge (8px, the intro's padding) and the last ends at the Download CV
 * button's right edge (28px, the top bar's inner padding).
 *
 * Mobile: unchanged, 2 columns of full-width folders and no label row.
 */
export default function TopicFolders() {
  const n = visibleTopics.length;
  const cols = desktopCols(n);
  const rows = Math.ceil(n / cols);

  // Unique projects across the visible folders (a project can sit in several topics)
  const projectTotal = new Set(
    visibleTopics.flatMap((t) => getProjectsByTopic(t.slug).map((p) => p.slug)),
  ).size;

  const gridVars = {
    "--cols": cols,
    "--rows": rows,
    "--mcols": Math.min(2, n),
    "--gap-y": FIT.gapY,
    // % = the grid's width, cqh = the section's height (resolved where the variable is used)
    "--fw": `min(
      calc((100% - (var(--cols) - 1) * ${FIT.gapX}) / var(--cols)),
      ${FIT.maxWidth},
      calc((100cqh - ${FIT.labelRow} - ${FIT.minSpace} - (var(--rows) - 1) * var(--gap-y)) / var(--rows) * 1.25)
    )`,
  } as React.CSSProperties;

  return (
    <section
      id="topics"
      aria-label={topicsSection.title}
      className="scroll-mt-20 pb-10 lg:scroll-mt-6 fit:flex fit:min-h-0 fit:flex-1 fit:flex-col fit:justify-center fit:pr-7 fit:pl-2 fit:pb-0 fit:[container-type:size]"
    >
      {/* Label row (desktop one-screen only) */}
      <div className="hidden fit:mb-5 fit:flex fit:h-5 fit:items-center fit:gap-4 fit:text-[13px] fit:tracking-[0.04em] fit:text-muted">
        <span>{selectedWork.eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
        <span>
          {projectTotal} {projectTotal === 1 ? ui.project : ui.projects}
        </span>
      </div>

      <ul
        style={gridVars}
        className="grid grid-cols-[repeat(var(--mcols),minmax(0,1fr))] gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] fit:grid-cols-[repeat(var(--cols),var(--fw))] fit:justify-between fit:gap-x-8 fit:gap-y-(--gap-y)"
      >
        {visibleTopics.map((topic, i) => {
          const projects = getProjectsByTopic(topic.slug);
          // A topic's own `preview` list wins. Otherwise: one preview per project (up to 3),
          // projects with an app icon first (shown as the icon), the rest as their cover.
          // No empty placeholder cards.
          const previews: FolderPreview[] = topic.preview
            ? topic.preview.slice(0, 3).map((item) => ({
                kind: item.kind === "card" ? "cover" : item.kind,
                src: item.src,
              }))
            : [...projects.filter((p) => p.icon), ...projects.filter((p) => !p.icon)]
                .slice(0, 3)
                .map((p) =>
                  p.icon ? { kind: "icon", src: p.icon } : { kind: "cover", src: getCover(p.slug) },
                );

          return (
            <li key={topic.slug}>
              <Reveal delay={(i % 3) * 0.06}>
                <TopicFolder
                  href={topic.href ?? `/topics/${topic.slug}`}
                  title={topic.title}
                  countLabel={topic.countLabel ?? projectCount(projects.length)}
                  previews={previews}
                  theme={themes[i % themes.length]}
                  className="w-full"
                />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
