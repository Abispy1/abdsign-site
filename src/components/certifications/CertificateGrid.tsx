"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Chip from "@/components/Chip";
import Lightbox from "@/components/Lightbox";
import { certificationsPage as t } from "@/content/site";

export type CertificateCard = {
  slug: string;
  title: string;
  type: string;
  date: string; // ISO
  dateLabel: string; // e.g. "2 Jun 2026"
  verifyUrl: string;
  image: { src: string; width: number; height: number };
};

/** Certificate cards (2 per row on desktop, 1 on mobile); the image opens the lightbox. */
export default function CertificateGrid({ items }: { items: CertificateCard[] }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
        {items.map((c, i) => (
          <li key={c.slug}>
            <Card className="flex h-full flex-col overflow-hidden p-2">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.openImage}: ${c.title}`}
                className="group block overflow-hidden rounded-[1.25rem] border border-ink/10 bg-brand-soft focus-visible:outline-offset-4"
              >
                <Image
                  src={c.image.src}
                  alt={t.imageAlt(c.title)}
                  width={c.image.width}
                  height={c.image.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </button>
              <div className="flex flex-1 flex-col gap-3 px-4 pt-5 pb-4 sm:px-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <Chip>{c.type}</Chip>
                  <time dateTime={c.date} className="text-sm text-muted">
                    {c.dateLabel}
                  </time>
                </div>
                <h2 className="text-h3">{c.title}</h2>
                <div className="mt-auto pt-2">
                  <Button href={c.verifyUrl} target="_blank" rel="noopener noreferrer" size="sm">
                    {t.verify}
                  </Button>
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <Lightbox
        items={items.map((c) => ({ type: "image", src: c.image.src, alt: t.imageAlt(c.title), caption: c.title }))}
        index={index}
        onChange={setIndex}
        label={t.heading}
      />
    </>
  );
}
