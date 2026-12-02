"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { caseStudyPage as t } from "@/content/site";

export type LightboxItem = {
  type: "image" | "video";
  src: string;
  alt: string;
  caption?: string;
  /** Video poster image */
  poster?: string;
};

/**
 * Full-size viewer in a native <dialog>. Images show uncropped; videos play with controls
 * and sound. Esc, the Close button or a click on the dark area closes it (which also
 * unmounts and stops any video); ← → move between items.
 */
export default function Lightbox({
  items,
  index,
  onChange,
  label,
}: {
  items: LightboxItem[];
  /** Open item, or null when closed */
  index: number | null;
  onChange: (index: number | null) => void;
  /** Accessible name when nothing is open */
  label: string;
}) {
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

  const close = () => onChange(null);
  const step = (dir: 1 | -1) => {
    if (index === null) return;
    onChange((index + dir + items.length) % items.length);
  };
  const item = open ? items[index] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={item ? item.alt : label}
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-navy/90"
    >
      {item && (
        // Clicking the empty area around the media closes the lightbox
        <div
          className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {item.type === "video" ? (
            <div className="flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
              <video
                key={item.src}
                src={item.src}
                poster={item.poster}
                controls
                autoPlay
                playsInline
                aria-label={item.alt}
                className="max-h-full max-w-full rounded-xl bg-black"
              />
            </div>
          ) : (
            <div className="relative min-h-0 w-full max-w-6xl flex-1">
              <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" />
            </div>
          )}
          {item.caption && (
            <p className="max-w-2xl text-center text-sm text-white/85">{item.caption}</p>
          )}

          <div className="flex shrink-0 items-center gap-3">
            {items.length > 1 && (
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
            {items.length > 1 && (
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
  );
}
