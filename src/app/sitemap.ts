import type { MetadataRoute } from "next";
import { projects, visibleTopics } from "@/content/projects";
import { site } from "@/content/site";

// Written to out/sitemap.xml at build time
export const dynamic = "force-static";

/** Indexable pages only: no /styleguide, no empty "coming soon" topics */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/contact",
    "/free-kits",
    "/certifications",
    ...visibleTopics.filter((t) => !t.href).map((t) => `/topics/${t.slug}`),
    ...projects.map((p) => `/work/${p.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
