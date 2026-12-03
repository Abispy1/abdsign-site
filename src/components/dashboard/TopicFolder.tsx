"use client";

import { MotionConfig, motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/**
 * One folder preview: an app icon (iOS-style), a tool logo on a white tile (same shape as
 * an icon), or a 4:3 cover card (src null = grid placeholder).
 */
export type FolderPreview = { kind: "icon" | "tile" | "app" | "cover"; src: string | null };
export type FolderTheme = {
  back: string;
  front: string;
  /** "light" = white text (dark folders), "dark" = ink text (light folders) */
  text: "light" | "dark";
  /** Optional thin outline so light folders stand out from the page background */
  outline?: string;
};

// Where 1, 2 or 3 previews sit: horizontal center (% of the folder width) and tilt (degrees)
const slots: Record<number, { center: number; rotate: number }[]> = {
  1: [{ center: 50, rotate: -3 }],
  2: [
    { center: 35, rotate: -7 },
    { center: 65, rotate: 6 },
  ],
  3: [
    { center: 27, rotate: -9 },
    { center: 50, rotate: 2 },
    { center: 73, rotate: 10 },
  ],
};

// Cover cards are 4:3 at 40% of the folder width; icons and tiles are square at 30%, so all
// are the same height and peek out of the folder by the same amount.
const WIDTH = { cover: 40, icon: 30, tile: 30, app: 30 };

const spring = { type: "spring", stiffness: 320, damping: 24 } as const;

// Small tilt plus a slight shrink: with the 1200px perspective, the flap's top edge
// projects at most ~3% wider, and the 0.97 scale cancels that, so on hover the flap
// never gets wider than the back panel or leaves the folder's box.
const FLAP_PERSPECTIVE = 1200;
const frontVariants: Variants = {
  rest: { rotateX: 0, scale: 1, transition: spring },
  hover: { rotateX: -10, scale: 0.97, transition: spring },
};

const gridBg = {
  backgroundColor: "var(--color-brand-soft)",
  backgroundImage:
    "linear-gradient(rgb(0 87 255 / 0.1) 1px, transparent 1px), linear-gradient(90deg, rgb(0 87 255 / 0.1) 1px, transparent 1px)",
  backgroundSize: "12px 12px",
};

/**
 * macOS-style folder built in CSS: back panel with a tab, preview cards peeking out,
 * and a front flap with the topic name. On hover/focus the flap tilts down and the
 * cards lift. MotionConfig "user" turns the movement off for reduced-motion users.
 */
export default function TopicFolder({
  href,
  title,
  countLabel,
  previews,
  theme,
  className = "",
}: {
  className?: string;
  href: string;
  title: string;
  countLabel: string;
  previews: FolderPreview[];
  theme: FolderTheme;
}) {
  const [active, setActive] = useState(false);
  const shown = previews.slice(0, 3);
  const positions = slots[shown.length] ?? [];
  const light = theme.text === "light";

  return (
    <MotionConfig reducedMotion="user">
      <Link
        href={href}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className={`block rounded-[1.5rem] focus-visible:outline-offset-4 ${className}`}
      >
        <motion.div
          initial={false}
          animate={active ? "hover" : "rest"}
          className="@container relative aspect-[5/4]"
        >
          {/* tab + back panel (a drop-shadow outlines the combined shape for light folders) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={theme.outline ? { filter: `drop-shadow(0 0 0.75px ${theme.outline})` } : undefined}
          >
            <div
              className="absolute top-[3%] left-0 h-[16%] w-[42%] rounded-t-[0.9rem] fit:rounded-t-[min(0.9rem,4.6cqw)]"
              style={{ background: theme.back }}
            />
            <div
              className="absolute inset-x-0 top-[12%] bottom-0 rounded-[1.25rem] rounded-tl-none fit:rounded-[min(1.25rem,6.4cqw)] fit:rounded-tl-none"
              style={{ background: theme.back }}
            />
          </div>

          {/* previews: one per project, up to 3 */}
          {shown.map((p, i) => {
            const pos = positions[i];
            const width = WIDTH[p.kind];
            const motionProps = {
              style: { left: `${pos.center - width / 2}%`, width: `${width}%`, zIndex: i === 1 ? 2 : 1 },
              variants: {
                rest: { y: "0%", rotate: pos.rotate, transition: spring },
                hover: { y: "-22%", rotate: pos.rotate * 1.2, transition: { ...spring, delay: i * 0.03 } },
              },
            };

            // Finished app icon (already a rounded square): shown as it is, with a soft shadow
            // that follows its shape
            if (p.kind === "app" && p.src) {
              return (
                <motion.div
                  key={i}
                  aria-hidden="true"
                  className="absolute top-[17%] aspect-square drop-shadow-[0_5px_8px_rgb(12_18_36/0.35)]"
                  {...motionProps}
                >
                  <Image src={p.src} alt="" fill sizes="128px" className="object-contain" />
                </motion.div>
              );
            }

            // Tool logo, centered on a white rounded-square tile (same shape as an app icon)
            if (p.kind === "tile" && p.src) {
              return (
                <motion.div
                  key={i}
                  aria-hidden="true"
                  className="absolute top-[17%] aspect-square overflow-hidden rounded-[22%] bg-white shadow-[0_6px_14px_-4px_rgb(12_18_36/0.4)] ring-1 ring-ink/5"
                  {...motionProps}
                >
                  <div className="relative size-full p-[18%]">
                    <div className="relative size-full">
                      <Image src={p.src} alt="" fill sizes="96px" className="object-contain" />
                    </div>
                  </div>
                </motion.div>
              );
            }

            // iOS-style app icon: rounded square (~22% radius), soft shadow, no card border
            if (p.kind === "icon" && p.src) {
              return (
                <motion.div
                  key={i}
                  aria-hidden="true"
                  className="absolute top-[17%] aspect-square overflow-hidden rounded-[22%] shadow-[0_6px_14px_-4px_rgb(12_18_36/0.4)]"
                  {...motionProps}
                >
                  <Image src={p.src} alt="" fill sizes="128px" className="object-cover" />
                </motion.div>
              );
            }

            return (
              <motion.div
                key={i}
                aria-hidden="true"
                className="absolute top-[17%] aspect-[4/3] rounded-[0.6rem] bg-white p-[3px] shadow-[0_6px_16px_-6px_rgb(12_18_36/0.35)] fit:rounded-[min(0.6rem,3.2cqw)] fit:p-[2px] fit:shadow-[0_4px_10px_-4px_rgb(12_18_36/0.35)]"
                {...motionProps}
              >
                <div
                  className="relative size-full overflow-hidden rounded-[0.45rem] fit:rounded-[min(0.45rem,2.4cqw)]"
                  style={p.src ? undefined : gridBg}
                >
                  {p.src && <Image src={p.src} alt="" fill sizes="160px" className="object-cover" />}
                </div>
              </motion.div>
            );
          })}

          {/* front flap */}
          <motion.div
            variants={frontVariants}
            className="absolute inset-x-0 bottom-0 z-10 flex h-[62%] flex-col items-center justify-center gap-[0.35em] rounded-[1.25rem] px-[8%] text-center fit:gap-[0.2em] fit:rounded-[min(1.25rem,6.4cqw)]"
            style={{
              originY: 1,
              transformPerspective: FLAP_PERSPECTIVE,
              background: `linear-gradient(180deg, rgb(255 255 255 / ${light ? 0.14 : 0.45}) 0%, rgb(255 255 255 / 0) 38%), ${theme.front}`,
              boxShadow: [
                `inset 0 1px 0 rgb(255 255 255 / ${light ? 0.35 : 0.8})`,
                theme.outline ? `inset 0 0 0 1px ${theme.outline}` : null,
                "0 -8px 18px -10px rgb(12 18 36 / 0.35)",
              ]
                .filter(Boolean)
                .join(", "),
            }}
          >
            <span
              className={`text-[clamp(0.95rem,7.2cqw,1.6rem)] leading-tight font-semibold fit:text-[clamp(15px,1.1vw,16px)] tracking-[-0.01em] ${light ? "text-white" : "text-ink"}`}
            >
              {title}
            </span>
            <span
              className={`text-[clamp(0.75rem,4.4cqw,0.95rem)] font-medium fit:text-[clamp(12px,0.9vw,13px)] ${light ? "text-white/85" : "text-ink/75"}`}
            >
              {countLabel}
            </span>
          </motion.div>
        </motion.div>
      </Link>
    </MotionConfig>
  );
}
