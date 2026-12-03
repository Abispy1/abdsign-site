import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Chip from "@/components/Chip";
import Container from "@/components/Container";
import CopyButton from "@/components/CopyButton";
import Reveal from "@/components/Reveal";
import SelectionHighlight from "@/components/SelectionHighlight";
import { freeKits } from "@/content/free-kits";
import { freeKitsPage as t, seo, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: t.title,
  description: seo.freeKits,
  path: "/free-kits",
});

const instagramUrl = site.socials.find((s) => s.label === "Instagram")!.href;

export default function FreeKitsPage() {
  return (
    <main className="flex-1 py-12 md:py-20">
      <Container>
        <header className="max-w-3xl space-y-5">
          <h1 className="text-h1">{t.heading}</h1>
          <p className="text-lg text-muted md:text-xl">{t.intro}</p>
        </header>

        {freeKits.length === 0 ? (
          <Card className="mt-12 px-6 py-14 text-center sm:px-12 md:mt-16 md:py-20">
            <p className="text-h3">{t.emptyTitle}</p>
            <p className="mx-auto mt-3 max-w-md text-muted">{t.emptyText}</p>
          </Card>
        ) : (
          <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
            {freeKits.map((kit, i) => (
              <li key={kit.keyword}>
                <Reveal delay={(i % 2) * 0.06} className="h-full">
                  <Card className="flex h-full flex-col gap-4 p-2">
                    {/* Cover: same destination as the card's main button */}
                    <a
                      href={kit.link ?? instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden rounded-[1.25rem] focus-visible:outline-offset-4"
                    >
                      <Image
                        src={kit.cover}
                        alt={kit.name}
                        width={1600}
                        height={1200}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                      />
                    </a>
                    <div className="flex flex-1 flex-col gap-4 px-4 pb-4 sm:px-6 sm:pb-6">
                      <div>
                        <Chip tone="neutral">{kit.format}</Chip>
                      </div>
                      <h2 className="text-h3">{kit.name}</h2>
                      <p className="text-muted">{kit.description}</p>

                      {/* Keyword box */}
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-bg px-5 py-4">
                        <div className="space-y-3">
                          <p className="text-xs font-medium tracking-wide text-muted uppercase">
                            {t.keywordLabel}
                          </p>
                          <p className="text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)] leading-none font-semibold tracking-[0.06em] text-ink">
                            <SelectionHighlight>{kit.keyword}</SelectionHighlight>
                          </p>
                        </div>
                        <CopyButton
                          text={kit.keyword}
                          label={t.copy}
                          copiedLabel={t.copied}
                          ariaLabel={t.copyKeywordLabel(kit.keyword)}
                          announcement={t.copiedAnnouncement(kit.keyword)}
                        />
                      </div>

                      <div className="mt-auto pt-2">
                        {kit.link ? (
                          <Button href={kit.link} target="_blank" rel="noopener noreferrer">
                            {t.downloadCta}
                          </Button>
                        ) : (
                          <Button href={instagramUrl} target="_blank" rel="noopener noreferrer">
                            {t.instagramCta}
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </main>
  );
}
