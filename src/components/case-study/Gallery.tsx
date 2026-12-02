"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Lightbox, { type LightboxItem } from "@/components/Lightbox";
import { caseStudyPage as t } from "@/content/site";

export type GalleryImage = {
  type: "image" | "video";
  src: string;
  width: number;
  height: number;
  poster?: string;
  caption?: string;
};

type Shape = "phone" | "portrait" | "wide";

// Phone screenshots, portrait posters and landscape shots each get their own row layout,
// so every item shows uncropped at its natural shape.
const shapeOf = ({ width, height }: GalleryImage): Shape => {
  const ratio = width / height;
  if (ratio < 0.6) return "phone";
  if (ratio < 0.9) return "portrait";
  return "wide";
};

const layout: Record<Shape, { grid: string; sizes: string }> = {
  phone: { grid: "grid-cols-2 sm:grid-cols-4", sizes: "(min-width: 640px) 25vw, 50vw" },
  portrait: { grid: "grid-cols-2 lg:grid-cols-3", sizes: "(min-width: 1024px) 33vw, 50vw" },
  wide: { grid: "sm:grid-cols-2", sizes: "(min-width: 640px) 50vw, 100vw" },
};

/** Splits the items into runs of the same shape, keeping their order */
function groupByShape(images: GalleryImage[]) {
  const groups: { shape: Shape; items: { img: GalleryImage; index: number }[] }[] = [];
  images.forEach((img, index) => {
    const shape = shapeOf(img);
    const last = groups.at(-1);
    if (last && last.shape === shape) last.items.push({ img, index });
    else groups.push({ shape, items: [{ img, index }] });
  });
  return groups;
}

/**
 * Grid video: muted, looped and inline, playing only while on screen.
 * With prefers-reduced-motion it doesn't autoplay (the poster shows instead).
 */
function GridVideo({ item }: { item: GalleryImage }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduced.matches) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        width={item.width}
        height={item.height}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-auto w-full"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 inline-flex size-8 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur-sm"
      >
        <svg viewBox="0 0 16 16" className="ml-0.5 size-3.5" fill="currentColor">
          <path d="M4 2.5v11l9-5.5-9-5.5Z" />
        </svg>
      </span>
    </>
  );
}

/**
 * Gallery: phone screens 4 per row, portrait images 3, landscape 2. In a landscape run with an
 * odd count the first item spans the full width, so no row is left half empty. Videos play
 * muted in the grid; clicking any item opens it full size (videos with sound and controls).
 */
export default function Gallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);

  const altFor = (i: number) =>
    images[i].caption || `${title} — ${t.imageLabel.toLowerCase()} ${i + 1}`;
  const lightboxItems: LightboxItem[] = images.map((img, i) => ({
    type: img.type,
    src: img.src,
    poster: img.poster,
    alt: altFor(i),
    caption: img.caption,
  }));

  return (
    <>
      <div className="space-y-4 md:space-y-6">
        {groupByShape(images).map(({ shape, items }) => {
          const leadFullWidth = shape === "wide" && items.length % 2 === 1;
          return (
            <ul key={items[0].img.src} className={`grid gap-4 md:gap-6 ${layout[shape].grid}`}>
              {items.map(({ img, index: i }, j) => {
                const full = leadFullWidth && j === 0;
                return (
                  <li key={img.src} className={full ? "sm:col-span-2" : undefined}>
                    <figure>
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`${t.openImage}: ${altFor(i)}`}
                        className="group relative block w-full overflow-hidden rounded-2xl border border-ink/10 bg-brand-soft focus-visible:outline-offset-4"
                      >
                        {img.type === "video" ? (
                          <GridVideo item={img} />
                        ) : (
                          <Image
                            src={img.src}
                            alt=""
                            width={img.width}
                            height={img.height}
                            sizes={full ? "(min-width: 1200px) 1136px, 100vw" : layout[shape].sizes}
                            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                          />
                        )}
                      </button>
                      {img.caption && (
                        <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>
                      )}
                    </figure>
                  </li>
                );
              })}
            </ul>
          );
        })}
      </div>

      <Lightbox items={lightboxItems} index={index} onChange={setIndex} label={title} />
    </>
  );
}
