import { existsSync } from "node:fs";
import path from "node:path";
import { coverPath } from "@/content/projects";

/**
 * Server-only: checks at build time whether public/images/projects/[slug].jpg exists.
 * Lets us render a placeholder instead of a broken image.
 */
export function getCover(slug: string): string | null {
  const src = coverPath(slug);
  return existsSync(path.join(process.cwd(), "public", src)) ? src : null;
}
