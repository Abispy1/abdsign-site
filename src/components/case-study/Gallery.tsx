"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { caseStudyPage as t } from "@/content/site";

export type GalleryImage = { src: string; caption?: string };

/**
 * 2-column image grid. Clicking an image opens it full size in a native <dialog>:
 * Esc, the Close button or a click on the dark backdrop closes it; ← → move between images.
 */
export default function Gallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  // Show/hide the dialog and lock page scroll while it's open.
  // Focus starts on Close; the browser returns focus to the thumbnail when it closes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const altFor = (i: number) =>
    images[i].caption || `${title} — ${t.imageLabel.toLowerCase()} ${i + 1}`;
  const step = (dir: 1 | -1) =>
    setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length));
  const close = () => setIndex(null);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6">
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.openImage}: ${altFor(i)}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ink/10 bg-brand-soft focus-visible:outline-offset-4"
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </button>
              {img.caption && (
                <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={open ? altFor(index) : title}
        onClose={close}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-navy/90"
      >
        {open && (
          // Clicking the empty area around the image closes the lightbox
          <div
            className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="relative min-h-0 w-full max-w-6xl flex-1">
              <Image
                src={images[index].src}
                alt={altFor(index)}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {images[index].caption && (
              <p className="max-w-2xl text-center text-sm text-white/85">
                {images[index].caption}
              </p>
            )}

            <div className="flex shrink-0 items-center gap-3">
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={t.previousImage}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <span aria-hidden="true">←</span>
                </button>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-navy transition-colors hover:bg-brand-soft"
              >
                {t.closeImage}
                <span aria-hidden="true">✕</span>
              </button>
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={t.nextImage}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
