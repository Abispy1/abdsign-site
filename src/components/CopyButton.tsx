"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copies `text` to the clipboard and shows `copiedLabel` for 2 seconds.
 * A polite live region tells screen-reader users it worked.
 */
export default function CopyButton({
  text,
  label,
  copiedLabel,
  ariaLabel,
  announcement,
}: {
  text: string;
  label: string;
  copiedLabel: string;
  ariaLabel: string;
  announcement: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers / non-secure contexts: copy through a hidden textarea
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={ariaLabel}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
          copied
            ? "border-emerald-600/30 bg-emerald-50 text-emerald-800"
            : "border-ink/20 text-ink hover:border-brand hover:text-brand"
        }`}
      >
        {copied && <span aria-hidden="true">✓</span>}
        {copied ? copiedLabel : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? announcement : ""}
      </span>
    </>
  );
}
