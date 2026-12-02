import type { HTMLAttributes } from "react";

/** Centered content column, max ~1200px, with responsive side padding. */
export default function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 ${className}`} {...props} />
  );
}
