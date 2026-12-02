import { existsSync, openSync, readSync, closeSync, readdirSync } from "node:fs";
import path from "node:path";

const IMAGE = /^(\d+)\.(jpe?g|png|webp)$/i;

export type GalleryFile = { src: string; width: number; height: number };

/** Reads an image's pixel size from its file header (JPEG, PNG, WebP). No packages needed. */
function imageSize(file: string): { width: number; height: number } | null {
  const fd = openSync(file, "r");
  const buf = Buffer.alloc(256 * 1024);
  const n = readSync(fd, buf, 0, buf.length, 0);
  closeSync(fd);
  const b = buf.subarray(0, n);

  // PNG: IHDR width/height at bytes 16–23
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  // JPEG: walk the markers to the first SOF (start of frame) segment
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) {
        i++;
        continue;
      }
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      const isSOF = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSOF) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      i += 2 + len;
    }
  }
  // WebP (VP8 / VP8L / VP8X)
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  }
  return null;
}

/**
 * Server-only: lists gallery images in public/images/projects/[slug]/ at build time,
 * named 01.jpg, 02.jpg, … and sorted by number, with their pixel sizes.
 * Missing or empty folder = no images.
 */
export function getGalleryImages(slug: string): GalleryFile[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((f) => IMAGE.test(f))
    .sort((a, b) => Number(a.match(IMAGE)![1]) - Number(b.match(IMAGE)![1]))
    .flatMap((f) => {
      const size = imageSize(path.join(dir, f));
      return size ? [{ src: `/images/projects/${slug}/${f}`, ...size }] : [];
    });
}
