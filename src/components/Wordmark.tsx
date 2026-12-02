import SelectionHighlight from "@/components/SelectionHighlight";

const sizes = {
  sm: "1.125rem",
  md: "1.5rem",
  lg: "3rem",
} as const;

export type WordmarkSize = keyof typeof sizes;

/** ABDSIGN® wordmark on the brand "selected text" highlight. */
export default function Wordmark({
  size = "md",
  className = "",
}: {
  size?: WordmarkSize;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block font-semibold leading-none tracking-[0.01em] text-ink ${className}`}
      style={{ fontSize: sizes[size] }}
    >
      <SelectionHighlight>
        ABDSIGN
        <span className="relative -top-[0.75em] ml-[0.04em] text-[0.42em] font-medium">®</span>
      </SelectionHighlight>
    </span>
  );
}
