import Link from "next/link";
import Card from "@/components/Card";
import ProjectChips from "@/components/ProjectChips";
import LangText from "@/components/LangText";
import ProjectCover from "@/components/ProjectCover";
import type { Project } from "@/content/projects";
import { ui } from "@/content/site";

export default function ProjectCard({
  project,
  large = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  fromTopic,
}: {
  project: Project;
  /** Topic page this card is on; the case study's back link returns there */
  fromTopic?: string;
  large?: boolean;
  sizes?: string;
}) {
  return (
    <Link
      href={fromTopic ? `/work/${project.slug}?from=${fromTopic}` : `/work/${project.slug}`}
      className="group block h-full rounded-3xl focus-visible:outline-offset-4"
    >
      <Card className="flex h-full flex-col overflow-hidden p-2 transition-[border-color,box-shadow] duration-300 group-hover:border-brand/30 group-hover:shadow-[0_16px_40px_-20px_rgb(0_87_255/0.35)]">
        <ProjectCover
          project={project}
          sizes={sizes}
          className={`rounded-[1.25rem] ${large ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"}`}
        />
        <div className="flex flex-1 flex-col gap-3 px-4 pt-5 pb-4 sm:px-5">
          <ProjectChips project={project} />
          <h3 className="text-h3 transition-colors group-hover:text-brand">{project.title}</h3>
          <p className="text-muted">
            <LangText text={project.summary} />
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[0.95rem] font-medium">
            {ui.viewCaseStudy}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </div>
      </Card>
    </Link>
  );
}
