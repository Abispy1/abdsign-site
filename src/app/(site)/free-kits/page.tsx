import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Chip from "@/components/Chip";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { freeKits } from "@/content/free-kits";
import { freeKitsPage as t, seo } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: t.title,
  description: seo.freeKits,
  path: "/free-kits",
});

const gridPlaceholder = {
  backgroundImage:
    "linear-gradient(rgb(0 87 255 / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(0 87 255 / 0.08) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
  backgroundPosition: "-1px -1px",
};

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
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
            {freeKits.map((kit, i) => (
              <li key={kit.name}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <Card className="flex h-full flex-col overflow-hidden p-2">
                    <div
                      className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-brand-soft"
                      style={kit.cover ? undefined : gridPlaceholder}
                    >
                      {kit.cover && (
                        <Image
                          src={kit.cover}
                          alt={`${kit.name} preview`}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 px-4 pt-5 pb-4">
                      {kit.tags.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                          {kit.tags.map((tag) => (
                            <li key={tag}>
                              <Chip>{tag}</Chip>
                            </li>
                          ))}
                        </ul>
                      )}
                      <h2 className="text-h3">{kit.name}</h2>
                      <p className="text-muted">{kit.description}</p>
                      <div className="mt-auto pt-3">
                        <Button href={kit.link} target="_blank" rel="noopener noreferrer">
                          {t.cta}
                        </Button>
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
