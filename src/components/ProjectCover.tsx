import Image from "next/image";
import ProjectChips from "@/components/ProjectChips";
import type { Project } from "@/content/projects";
import { getCover } from "@/lib/covers";

/** Cover image, or a clean placeholder when the image file is missing. */
export default function ProjectCover({
  project,
  sizes,
  priority = false,
  className = "",
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const src = getCover(project.slug);

  return (
    <div className={`relative overflow-hidden bg-brand-soft ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={`${project.title} cover`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-end gap-4 p-6 sm:p-8"
          style={{
            // faint blue artboard grid
            backgroundImage:
              "linear-gradient(rgb(0 87 255 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(0 87 255 / 0.07) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            backgroundPosition: "-1px -1px",
          }}
        >
          <p className="max-w-[18ch] text-h3 text-ink">{project.title}</p>
          <ProjectChips project={project} tone="neutral" />
        </div>
      )}
    </div>
  );
}
