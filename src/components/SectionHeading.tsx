import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string;
  title?: string;
  id?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-brand uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-brand" />
          {eyebrow}
        </p>
        {title && (
          <h2 id={id} className="text-h2">
            {title}
          </h2>
        )}
      </div>
      {children}
    </div>
  );
}
