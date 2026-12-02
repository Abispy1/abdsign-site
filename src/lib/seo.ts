import type { Metadata } from "next";
import { seo, site } from "@/content/site";

/** Generated before every build by scripts/generate-images.mjs */
export const DEFAULT_OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: seo.ogImageAlt,
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/**
 * Full metadata for one page: title, description, canonical URL, Open Graph and Twitter card.
 * Next.js replaces (doesn't merge) openGraph/twitter objects between layouts and pages,
 * so every page builds the complete set here.
 *
 * - `title` is the short page title ("Contact"); the layout template adds " — Abdullah Al-Azzawi".
 *   Leave it out on the homepage to use the full site title.
 * - `path` is the page's URL path, resolved against metadataBase (https://abdsignworks.com).
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noindex = false,
}: {
  title?: string;
  description: string;
  path: string;
  image?: OgImage;
  noindex?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : site.title;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
