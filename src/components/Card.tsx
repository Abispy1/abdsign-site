import type { HTMLAttributes } from "react";

export default function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-3xl border border-ink/10 bg-surface shadow-soft ${className}`}
      {...props}
    />
  );
}
