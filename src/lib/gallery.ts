import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync } from "node:fs";
import path from "node:path";

// Gallery files: 01.jpg, 02.png, 03.mp4 … (images: jpg/jpeg/png/webp, video: mp4).
// A video's poster is NN-poster.jpg (or .png/.webp) next to it; posters aren't gallery items.
const MEDIA = /^(\d+)\.(jpe?g|png|webp|mp4)$/i;

export type GalleryFile = {
  type: "image" | "video";
  src: string;
  width: number;
  height: number;
  /** Video poster */
  poster?: string;
};

/** Reads an image's pixel size from its file header (JPEG, PNG, WebP). No packages needed. */
export function imageSize(file: string): { width: number; height: number } | null {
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

/** Reads an MP4's display size from the first video track header ('tkhd' box). */
function videoSize(file: string): { width: number; height: number } | null {
  const b = readFileSync(file);
  let from = 0;
  for (;;) {
    const at = b.indexOf("tkhd", from, "ascii");
    if (at < 4) return null;
    const version = b[at + 4];
    const off = at + (version === 1 ? 92 : 80); // width/height are 16.16 fixed-point
    if (off + 8 <= b.length) {
      const width = b.readUInt32BE(off) >>> 16;
      const height = b.readUInt32BE(off + 4) >>> 16;
      if (width > 0 && height > 0) return { width, height }; // audio tracks are 0×0
    }
    from = at + 4;
  }
}

/**
 * Server-only: lists gallery media in public/images/projects/[slug]/ at build time,
 * sorted by number, with pixel sizes. Missing or empty folder = no gallery.
 */
export function getGalleryImages(slug: string): GalleryFile[] {
  const dir = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!existsSync(dir)) return [];
  const files = readdirSync(dir);
  const url = (f: string) => `/images/projects/${slug}/${f}`;

  return files
    .filter((f) => MEDIA.test(f))
    .sort((a, b) => Number(a.match(MEDIA)![1]) - Number(b.match(MEDIA)![1]))
    .flatMap((f): GalleryFile[] => {
      const [, num, ext] = f.match(MEDIA)!;
      if (ext.toLowerCase() !== "mp4") {
        const size = imageSize(path.join(dir, f));
        return size ? [{ type: "image", src: url(f), ...size }] : [];
      }
      const poster = files.find((p) => new RegExp(`^${num}-poster\\.(jpe?g|png|webp)$`, "i").test(p));
      const size =
        (poster && imageSize(path.join(dir, poster))) ||
        videoSize(path.join(dir, f)) || { width: 1920, height: 1080 };
      return [{ type: "video", src: url(f), ...size, ...(poster ? { poster: url(poster) } : {}) }];
    });
}
