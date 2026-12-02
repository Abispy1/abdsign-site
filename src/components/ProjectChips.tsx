import Chip from "@/components/Chip";
import { getTopic, type Project } from "@/content/projects";
import { ui } from "@/content/site";

export default function ProjectChips({
  project,
  tone = "brand",
  className = "",
}: {
  project: Project;
  /** Use "neutral" (white chips) on brand-soft backgrounds */
  tone?: "brand" | "neutral";
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {project.topics.map((slug) => (
        <li key={slug}>
          <Chip tone={tone}>{getTopic(slug)?.title ?? slug}</Chip>
        </li>
      ))}
      {project.concept && (
        <li>
          <Chip tone="neutral" className="border-dashed">
            {ui.concept}
          </Chip>
        </li>
      )}
    </ul>
  );
}
