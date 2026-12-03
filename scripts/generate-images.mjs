// Generates the share image and icon set before every build (npm "prebuild"):
//   public/og.png          1200×630 Open Graph / Twitter image
//   src/app/icon.png       512×512  white "A" on a #0057FF rounded square
//   src/app/apple-icon.png 180×180  same "A", full-bleed square (iOS rounds the corners itself)
//   src/app/favicon.ico    16 / 32 / 48 px
//   public/images/projects/drtagy-icon.png     512×512 gold deer on DR.TAGY green (homepage folders)
//   public/images/projects/al-iraqiya-icon.png 512×512 white IMN emblem on navy   (homepage folders)
//   public/images/tools/figma-app-icon.svg     Figma's logo on a #1E1E1E app-icon square, same shape
//                                              as Adobe's Photoshop/Illustrator icons (homepage folder)
//   (logo sources live in assets-src/brand/)
//
// Rendering uses next/og (bundled with Next.js, no extra install) with Jost from Google Fonts.
// If the font can't be downloaded (offline build) the existing files are kept.

import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const root = process.cwd();
const require = createRequire(path.join(root, "package.json"));
const { ImageResponse } = await import(require.resolve("next/og"));

const OUT = {
  og: path.join(root, "public/og.png"),
  icon: path.join(root, "src/app/icon.png"),
  apple: path.join(root, "src/app/apple-icon.png"),
  favicon: path.join(root, "src/app/favicon.ico"),
  drtagyIcon: path.join(root, "public/images/projects/drtagy-icon.png"),
  iraqiyaIcon: path.join(root, "public/images/projects/al-iraqiya-icon.png"),
  figmaAppIcon: path.join(root, "public/images/tools/figma-app-icon.svg"),
};

const BRAND = "#0057FF";
const BRAND_SOFT = "#E0ECFC";
const INK = "#2F3B4D";
const NAVY = "#0C1224";
const MUTED = "#5B6472"; // a touch darker than the site's muted, for the light OG background

// --- fonts ----------------------------------------------------------------------------
async function loadJost(weight) {
  // An old User-Agent makes Google Fonts serve TTF, which next/og can read (it can't read woff2)
  const css = await fetch(`https://fonts.googleapis.com/css2?family=Jost:wght@${weight}`, {
    headers: { "User-Agent": "Mozilla/4.0" },
  }).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  if (!url) throw new Error(`No Jost ${weight} font URL found`);
  return fetch(url).then((r) => r.arrayBuffer());
}

let fonts;
try {
  const [semibold, bold] = await Promise.all([loadJost(600), loadJost(700)]);
  fonts = [
    { name: "Jost", data: semibold, weight: 600, style: "normal" },
    { name: "Jost", data: bold, weight: 700, style: "normal" },
  ];
} catch (err) {
  if (Object.values(OUT).every((f) => existsSync(f))) {
    console.warn(`[images] Couldn't load Jost (${err.message}); keeping the existing images.`);
    process.exit(0);
  }
  throw err;
}

// --- tiny element helper (no JSX in a plain .mjs file) ---------------------------------
// next/og needs display:flex on any div with several children, so it's the default here
const h = (type, style, ...children) => ({
  type,
  props: { style: { display: "flex", ...style }, children: children.length === 1 ? children[0] : children },
});

const render = async (element, width, height) =>
  Buffer.from(await new ImageResponse(element, { width, height, fonts }).arrayBuffer());

// --- Open Graph image -----------------------------------------------------------------
const wordmark = h(
  "div",
  {
    display: "flex",
    position: "relative",
    alignItems: "flex-start",
    padding: "12px 18px 8px",
    background: "#C9DCFA",
    color: INK,
    fontSize: 52,
    fontWeight: 600,
    letterSpacing: 1,
  },
  // text cursor + dot handle, like selected text in a design tool
  h("div", { position: "absolute", left: 0, top: -8, bottom: -8, width: 4, background: BRAND }),
  h("div", {
    position: "absolute",
    left: -6,
    top: -16,
    width: 16,
    height: 16,
    borderRadius: 8,
    background: BRAND,
  }),
  "ABDSIGN",
  h("div", { fontSize: 22, marginLeft: 4, marginTop: 4 }, "®"),
);

const og = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    height: "100%",
    padding: "84px 88px",
    fontFamily: "Jost",
    backgroundColor: BRAND_SOFT,
    backgroundImage:
      "linear-gradient(rgba(0,87,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(0,87,255,0.09) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
  },
  h(
    "div",
    { display: "flex", justifyContent: "space-between", alignItems: "center" },
    wordmark,
    h("div", { fontSize: 26, fontWeight: 600, color: MUTED }, "abdsignworks.com"),
  ),
  h(
    "div",
    { display: "flex", flexDirection: "column" },
    h(
      "div",
      { fontSize: 104, fontWeight: 700, color: NAVY, letterSpacing: -2, lineHeight: 1.05 },
      "Abdullah Al-Azzawi",
    ),
    h(
      "div",
      { fontSize: 38, fontWeight: 600, color: MUTED, marginTop: 20 },
      "UI/UX Designer & Frontend Developer · Baghdad",
    ),
  ),
);

// --- icons ----------------------------------------------------------------------------
const letterA = (size, rounded) =>
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      background: BRAND,
      borderRadius: rounded ? Math.round(size * 0.22) : 0,
      color: "white",
      fontFamily: "Jost",
      fontWeight: 700,
      fontSize: Math.round(size * 0.68),
      lineHeight: 1,
      paddingTop: Math.round(size * 0.04), // optical centering: Jost's "A" sits high in its line box
    },
    "A",
  );

// ICO file holding PNG images (supported by every current browser)
function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); // color planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

// --- brand app icons (square, full-bleed: the site rounds the corners) ------------------
// The logo's bounding box (in source pixels) is scaled to `heightPct` of the icon and centered.
async function logoIcon({ bg, file, box, heightPct = 0.6, size = 512 }) {
  const data = await readFile(path.join(root, file));
  const src = `data:image/png;base64,${data.toString("base64")}`;
  const { imgW, imgH, x0, y0, x1, y1 } = box;
  const scale = (size * heightPct) / (y1 - y0);
  const cx = ((x0 + x1) / 2) * scale;
  const cy = ((y0 + y1) / 2) * scale;
  return render(
    h(
      "div",
      { position: "relative", width: "100%", height: "100%", background: bg },
      {
        type: "img",
        props: {
          src,
          width: Math.round(imgW * scale),
          height: Math.round(imgH * scale),
          style: { position: "absolute", left: Math.round(size / 2 - cx), top: Math.round(size / 2 - cy) },
        },
      },
    ),
    size,
    size,
  );
}

// --- Figma "app icon" (plain SVG, no fonts needed) -------------------------------------
// Figma's logo paths are used unmodified; only the viewBox frames them. The background is
// Adobe's own rounded-square path from photoshop.svg, so size and corner radius match exactly.
async function figmaAppIcon() {
  const figma = await readFile(path.join(root, "assets-src/brand/tools/figma.svg"), "utf8");
  const adobe = await readFile(path.join(root, "public/images/tools/photoshop.svg"), "utf8");
  const logo = figma.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").trim();
  const square = adobe.match(/<path id="Vector" d="([^"]+)"/)[1];
  // Logo bounds in Figma's 1024×1280 artwork: x 312–712, y 340–940 (400×600). Shown at 50% height.
  const h = 120;
  const w = (h * 400) / 600;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240" fill="none">
<path d="${square}" fill="#1E1E1E"/>
<svg x="${(240 - w) / 2}" y="${(240 - h) / 2}" width="${w}" height="${h}" viewBox="312 340 400 600" fill="none">
${logo}
</svg>
</svg>
`;
}

// --- write ----------------------------------------------------------------------------
const faviconPngs = await Promise.all(
  [16, 32, 48].map(async (size) => ({ size, data: await render(letterA(size, true), size, size) })),
);

await Promise.all([
  render(og, 1200, 630).then((b) => writeFile(OUT.og, b)),
  render(letterA(512, true), 512, 512).then((b) => writeFile(OUT.icon, b)),
  render(letterA(180, false), 180, 180).then((b) => writeFile(OUT.apple, b)),
  writeFile(OUT.favicon, toIco(faviconPngs)),
  // DR.TAGY favicon deer (transparent PNG, deer at x 544–1044, y 36–896)
  logoIcon({
    bg: "#257349",
    file: "assets-src/brand/drtagy-favicon.png",
    box: { imgW: 1536, imgH: 1024, x0: 544, y0: 36, x1: 1044, y1: 896 },
  }).then((b) => writeFile(OUT.drtagyIcon, b)),
  // IMN / Al Iraqiya emblem (white, transparent PNG, fills 0–298 × 0–484)
  logoIcon({
    bg: NAVY,
    file: "assets-src/brand/imn-logo.png",
    box: { imgW: 317, imgH: 497, x0: 0, y0: 0, x1: 298, y1: 484 },
  }).then((b) => writeFile(OUT.iraqiyaIcon, b)),
  figmaAppIcon().then((svg) => writeFile(OUT.figmaAppIcon, svg)),
]);

console.log("[images] og.png, icon.png, apple-icon.png, favicon.ico, brand app icons and Figma app icon generated");
