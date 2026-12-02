import type { Metadata } from "next";
import path from "node:path";
import CertificateGrid, { type CertificateCard } from "@/components/certifications/CertificateGrid";
import Container from "@/components/Container";
import { certificateImage, certifications, verifyUrl } from "@/content/certifications";
import { certificationsPage as t, seo } from "@/content/site";
import { imageSize } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: t.title,
  description: seo.certifications,
  path: "/certifications",
});

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function CertificationsPage() {
  // Image sizes are read at build time so the cards keep each certificate's real shape
  const items: CertificateCard[] = certifications.map((c) => {
    const src = certificateImage(c.slug);
    const size = imageSize(path.join(process.cwd(), "public", src)) ?? { width: 1600, height: 1219 };
    return {
      slug: c.slug,
      title: c.title,
      type: c.type,
      date: c.date,
      dateLabel: dateFormat.format(new Date(`${c.date}T00:00:00Z`)),
      verifyUrl: verifyUrl(c.id),
      image: { src, ...size },
    };
  });

  return (
    <main className="flex-1 py-12 md:py-20">
      <Container>
        <header className="max-w-3xl space-y-5">
          <h1 className="text-h1">{t.heading}</h1>
          <p className="text-lg text-muted md:text-xl">{t.intro}</p>
        </header>
        <CertificateGrid items={items} />
      </Container>
    </main>
  );
}
