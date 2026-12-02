import Image from "next/image";
import Link from "next/link";
import LocalTime from "@/components/LocalTime";
import SelectionHighlight from "@/components/SelectionHighlight";
import SocialLinks from "@/components/SocialLinks";
import StatusPill from "@/components/StatusPill";
import Wordmark from "@/components/Wordmark";
import { hero, profile, site } from "@/content/site";

/**
 * Desktop (≥1024px): sticky full-height sidebar card.
 * Mobile: the same content as a profile card at the top of the page.
 */
export default function ProfileSidebar({
  isHome,
  className = "",
}: {
  /** The headline is the page's h1 on the homepage only */
  isHome: boolean;
  className?: string;
}) {
  const Heading = isHome ? "h1" : "p";

  return (
    <aside
      aria-label="Profile"
      className={`flex flex-col items-center gap-6 rounded-3xl border border-ink/10 bg-surface px-6 py-8 text-center shadow-soft lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:justify-between lg:gap-5 lg:overflow-y-auto lg:px-8 ${className}`}
    >
      <Link href="/" aria-label={profile.homeLabel} className="hidden self-start py-1 lg:block">
        <Wordmark size="sm" />
      </Link>

      <div className="relative h-64 w-44 shrink-0 overflow-hidden rounded-full bg-brand-soft lg:h-auto lg:max-h-[22rem] lg:min-h-[10rem] lg:w-[min(13.5rem,70%)] lg:flex-1">
        <Image
          src={hero.photo.src}
          alt={hero.photo.alt}
          fill
          priority
          sizes="(min-width: 1024px) 216px, 176px"
          className="object-cover object-[50%_18%]"
        />
      </div>

      <div className="flex flex-col items-center gap-5">
        <Heading className="text-[2.5rem] leading-[1.08] font-semibold tracking-[-0.025em] text-ink lg:text-[2.625rem]">
          {hero.headline.map((line, i) => (
            <span key={line} className="block">
              {i === hero.highlightLine ? (
                <SelectionHighlight className="my-[0.08em]">{line}</SelectionHighlight>
              ) : (
                line
              )}
            </span>
          ))}
        </Heading>

        <div className="flex flex-wrap justify-center gap-2">
          <StatusPill label={hero.status} />
          <LocalTime timeZone={site.timeZone} label={hero.timeLabel} />
        </div>
      </div>

      <SocialLinks className="justify-center" />
    </aside>
  );
}
