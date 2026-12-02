import Image from "next/image";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import CvButton from "@/components/CvButton";
import LocalTime from "@/components/LocalTime";
import SelectionHighlight from "@/components/SelectionHighlight";
import { hero, site } from "@/content/site";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-16 md:pt-16 md:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/15 bg-surface px-4 text-sm font-medium text-ink">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {hero.status}
            </span>
            <LocalTime timeZone={site.timeZone} label={hero.timeLabel} />
          </div>

          <h1
            id="hero-title"
            className="text-[clamp(3rem,1.5rem+5vw,6rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-ink"
          >
            {hero.headline.map((line, i) => (
              <span key={line} className="block">
                {i === hero.highlightLine ? (
                  <SelectionHighlight className="my-[0.06em] -ml-[0.16em]">{line}</SelectionHighlight>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-[34rem] text-[1.125rem] leading-relaxed text-muted md:text-[1.25rem]">
            {hero.intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <CvButton variant="secondary" />
          </div>
        </div>

        <Card className="mx-auto w-full max-w-md p-2 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-brand-soft">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
              className="object-cover object-top"
            />
          </div>
        </Card>
      </Container>
    </section>
  );
}
