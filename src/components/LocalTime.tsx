"use client";

import { useSyncExternalStore } from "react";

const formatters = new Map<string, Intl.DateTimeFormat>();
const formatTime = (timeZone: string) => {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false });
    formatters.set(timeZone, f);
  }
  return f.format(new Date());
};

// Fire on each new minute (aligned to the clock), then every 60s
function subscribe(onChange: () => void) {
  let interval: ReturnType<typeof setInterval> | undefined;
  const timeout = setTimeout(() => {
    onChange();
    interval = setInterval(onChange, 60_000);
  }, 60_000 - (Date.now() % 60_000));
  return () => {
    clearTimeout(timeout);
    if (interval) clearInterval(interval);
  };
}

/**
 * Live local time for a time zone. The server (static HTML) renders "--:--";
 * the browser fills in the real time after hydration, so there is no mismatch.
 */
export default function LocalTime({ timeZone, label }: { timeZone: string; label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatTime(timeZone),
    () => null,
  );

  return (
    <span className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/15 bg-surface px-4 text-sm font-medium text-ink">
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 text-brand" fill="none">
        <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4.75V8l2.25 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span>{label}</span>
      <time className="tabular-nums" aria-live="off" suppressHydrationWarning>
        {time ?? "--:--"}
      </time>
    </span>
  );
}
