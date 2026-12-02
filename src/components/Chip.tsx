import type { ReactNode } from "react";

/** Small rounded label for project categories. */
export default function Chip({
  children,
  tone = "brand",
  className = "",
}: {
  children: ReactNode;
  tone?: "brand" | "neutral";
  className?: string;
}) {
  const tones = {
    brand: "bg-brand-soft text-ink",
    neutral: "border border-ink/15 bg-surface text-ink",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium leading-none ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
