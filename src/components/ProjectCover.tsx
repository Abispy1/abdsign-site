import Image from "next/image";
import type { Project } from "@/content/projects";
import { getCover } from "@/lib/covers";

/** Cover image, or a plain grid placeholder when the image file is missing. */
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
          className="absolute inset-0"
          style={{
            // faint blue artboard grid
            backgroundImage:
              "linear-gradient(rgb(0 87 255 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(0 87 255 / 0.08) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "-1px -1px",
          }}
        />
      )}
    </div>
  );
}
