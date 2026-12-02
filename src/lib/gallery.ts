import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const IMAGE = /^(\d+)\.(jpe?g|png|webp)$/i;

/**
 * Server-only: lists gallery images in public/images/projects/[slug]/ at build time,
 * named 01.jpg, 02.jpg, … and sorted by number. Missing or empty folder = no images.
 */
export function getGalleryImages(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((f) => IMAGE.test(f))
    .sort((a, b) => Number(a.match(IMAGE)![1]) - Number(b.match(IMAGE)![1]))
    .map((f) => `/images/projects/${slug}/${f}`);
}
