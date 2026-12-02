import type { ReactNode } from "react";

/**
 * The brand's "selected text" look: brand-soft box, blue text cursor on the
 * left edge and a dot handle on top. Sized in em, so it follows the font size.
 */
export default function SelectionHighlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const caret = "max(1.5px, 0.055em)";

  return (
    <span
      className={`relative inline-block bg-brand-soft px-[0.16em] pt-[0.14em] pb-[0.1em] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute bg-brand"
        style={{ left: 0, top: "-0.14em", bottom: "-0.14em", width: caret }}
      />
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
      {children}
    </span>
  );
}
