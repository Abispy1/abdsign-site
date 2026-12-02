"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/Button";
import { cvHref, navItems } from "@/components/nav";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  // Close with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="ml-auto md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/20 bg-surface px-4 text-sm font-medium text-ink"
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true" className="relative block h-2.5 w-4">
          <span
            className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-200 motion-reduce:transition-none ${open ? "top-1 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-200 motion-reduce:transition-none ${open ? "top-1 -rotate-45" : "top-2"}`}
          />
        </span>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-ink/10 bg-surface shadow-soft"
      >
        <nav aria-label="Main" className="px-4 pt-2 pb-5 sm:px-6">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-ink/10">
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-4 text-h4 text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={cvHref} onClick={close} className="mt-5 w-full">
            Download CV
          </Button>
        </nav>
      </div>
    </div>
  );
}
