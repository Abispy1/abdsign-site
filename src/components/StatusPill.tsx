/** Green-dot status pill, e.g. "Available for work" */
export default function StatusPill({ label }: { label: string }) {
  return (
    <span className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/15 bg-surface px-4 text-sm font-medium text-ink">
      <span aria-hidden="true" className="relative flex size-2">
        <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      {label}
    </span>
  );
}
