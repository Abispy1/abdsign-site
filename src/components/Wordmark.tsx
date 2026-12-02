import type { CSSProperties } from "react";

const sizes = {
  sm: "1.125rem",
  md: "1.5rem",
  lg: "3rem",
} as const;

export type WordmarkSize = keyof typeof sizes;

/**
 * ABDSIGN® wordmark styled like selected text in a design tool:
 * a brand-soft highlight box, a blue text cursor on its left edge
 * and a small blue dot handle on top of the cursor.
 * Everything is sized in em, so it scales with the `size` prop.
 */
export default function Wordmark({
  size = "md",
  className = "",
}: {
  size?: WordmarkSize;
  className?: string;
}) {
  const caret = "max(1.5px, 0.055em)";

  return (
    <span
      className={`relative inline-block font-semibold leading-none tracking-[0.01em] text-ink ${className}`}
      style={{ fontSize: sizes[size] } as CSSProperties}
    >
      <span className="relative inline-block bg-brand-soft px-[0.16em] pt-[0.14em] pb-[0.1em]">
        {/* text cursor */}
        <span
          aria-hidden="true"
          className="absolute bg-brand"
          style={{ left: 0, top: "-0.14em", bottom: "-0.14em", width: caret }}
        />
        {/* dot handle */}
        <span
          aria-hidden="true"
          className="absolute rounded-full bg-brand"
          style={{
            left: `calc(${caret} / 2)`,
            top: "-0.14em",
            width: "max(5px, 0.22em)",
            height: "max(5px, 0.22em)",
            transform: "translate(-50%, -50%)",
          }}
        />
        ABDSIGN
        <span className="relative -top-[0.75em] ml-[0.04em] text-[0.42em] font-medium">®</span>
      </span>
    </span>
  );
}
