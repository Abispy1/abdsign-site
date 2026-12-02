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
      className={`flex flex-col items-center gap-6 rounded-3xl border border-ink/10 bg-surface px-6 py-8 text-center shadow-soft lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:justify-between lg:gap-[clamp(0.75rem,2vh,1.25rem)] lg:overflow-y-auto lg:px-6 lg:py-[clamp(1.25rem,3vh,2rem)] ${className}`}
    >
      <Link href="/" aria-label={profile.homeLabel} className="hidden self-start py-1 lg:block">
        <Wordmark size="sm" />
      </Link>

      {/* Desktop (short screens): the photo area takes the spare height and the pill is the
          largest 2:3 oval that fits it.
          Desktop one-screen ("fit"): a smaller 3:4 oval, at most 260px wide and 38% of the
          sidebar's height; justify-between spreads the leftover space evenly. */}
      <div className="flex shrink-0 justify-center lg:min-h-[8rem] lg:w-full lg:flex-1 lg:items-center lg:[container-type:size] fit:min-h-0 fit:flex-none fit:[container-type:normal]">
        <div className="relative h-64 w-44 overflow-hidden rounded-full border border-brand/20 bg-brand-soft lg:aspect-[2/3] lg:h-[min(100cqh,30rem)] lg:w-auto fit:aspect-[3/4] fit:h-[min(calc((100dvh-3rem)*0.38),346px)]">
          <Image
            src={hero.photo.src}
            alt={hero.photo.alt}
            fill
            priority
            sizes="(min-width: 1024px) 260px, 176px"
            // multiply turns the photo's white background into the brand-soft fill
            className="object-cover object-[50%_30%] mix-blend-multiply"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-5 lg:gap-[clamp(0.75rem,2vh,1.25rem)]">
        <Heading className="text-[2.5rem] leading-[1.08] font-semibold tracking-[-0.025em] text-ink lg:text-[clamp(2rem,4.6vh,2.625rem)] fit:text-[clamp(36px,5vh,48px)]">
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
