import Link from "next/link";
import CvButton from "@/components/CvButton";
import { nav, stats } from "@/content/site";

/**
 * Desktop: stats on the left, Free Kits / Contact + Download CV on the right.
 * Mobile: just the stats as a 3-column row (the header has the links).
 */
export default function TopBar({ showOnMobile }: { showOnMobile: boolean }) {
  const links = nav.filter((n) => !n.href.startsWith("/#"));

  return (
    <div
      className={`${showOnMobile ? "block" : "hidden lg:block"} rounded-3xl border border-ink/10 bg-surface shadow-soft`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-2 py-4 sm:px-4 lg:px-7 lg:py-[clamp(0.75rem,1.8vh,1.25rem)]">
        <ul className="grid w-full grid-cols-3 divide-x divide-ink/10 lg:flex lg:w-auto lg:gap-7 lg:divide-x-0">
          {stats.map((s) => (
            <li
              key={s.label}
              className="flex flex-col items-center gap-1 px-2 text-center lg:flex-row lg:items-center lg:gap-2.5 lg:px-0 lg:text-left"
            >
              <span className="text-[2rem] leading-none font-semibold tracking-tight text-ink lg:text-[clamp(2rem,4.2vh,2.5rem)] fit:text-[clamp(18px,2.2vh,22px)]">
                {s.number}
              </span>
              <span className="max-w-[7.5rem] text-xs leading-snug text-muted sm:text-sm lg:max-w-[6.5rem] fit:text-[13px]">
                {s.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink/[0.06]"
            >
              {l.label}
            </Link>
          ))}
          <CvButton variant="primary" size="sm" className="ml-2" />
        </div>
      </div>
    </div>
  );
}
