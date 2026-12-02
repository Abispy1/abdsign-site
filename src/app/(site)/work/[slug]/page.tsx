import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Gallery from "@/components/case-study/Gallery";
import Container from "@/components/Container";
import LangText from "@/components/LangText";
import ProjectChips from "@/components/ProjectChips";
import ProjectCover from "@/components/ProjectCover";
import Reveal from "@/components/Reveal";
import { getCaseStudy } from "@/content/case-studies";
import { getNextProject, getProject, getTopic, projects } from "@/content/projects";
import { caseStudyPage as t } from "@/content/site";
import { getCover } from "@/lib/covers";
import { getGalleryImages } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";

// One static page per case study at build time
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const cover = getCover(project.slug);
  return pageMetadata({
    title: project.title,
    description: getCaseStudy(slug)?.overview || project.summary,
    path: `/work/${project.slug}`,
    // Use the project's cover as the share image when it exists
    ...(cover ? { image: { url: cover, alt: `${project.title} cover` } } : {}),
  });
}

/** A page section that only renders when it has content */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-ink/10 py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:py-14">
        <h2 className="flex items-center gap-2 self-start text-sm font-medium tracking-wide text-brand uppercase md:pt-1.5">
          <span aria-hidden="true" className="h-px w-6 bg-brand" />
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </section>
    </Reveal>
  );
}

const prose = "max-w-[44rem] text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed";

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = getCaseStudy(slug);
  const topic = getTopic(project.topics[0]);
  const next = getNextProject(slug);
  const gallery = getGalleryImages(slug).map((src, i) => ({
    src,
    caption: cs?.galleryCaptions[i] || undefined,
  }));

  // Not live yet → never link to a website, even if a URL is set
  const liveUrl = project.launchingSoon ? undefined : cs?.liveUrl;

  // Meta cards: only the ones with a value
  const meta = [
    { label: t.meta.role, value: cs?.role },
    { label: t.meta.year, value: cs?.year ? String(cs.year) : "" },
    { label: t.meta.tools, value: cs?.tools.join(", ") },
    { label: t.meta.platform, value: cs?.platform },
  ].filter((m) => m.value?.trim());

  return (
    <main className="flex-1 py-10 md:py-16">
      <Container>
        {topic && (
          <Link
            href={`/topics/${topic.slug}`}
            className="group inline-flex items-center gap-2 rounded-full text-sm font-medium text-muted transition-colors hover:text-brand"
          >
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
            >
              ←
            </span>
            {t.backTo} {topic.title}
          </Link>
        )}

        <header className="mt-8 space-y-5">
          <h1 className="max-w-4xl text-h1">{project.title}</h1>
          <p className="max-w-2xl text-lg text-muted md:text-xl">
            <LangText text={project.summary} />
          </p>
          <ProjectChips project={project} />
        </header>

        {meta.length > 0 && (
          <dl className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-3">
            {meta.map((m) => (
              <Card key={m.label} className="rounded-2xl px-5 py-4">
                <dt className="text-xs font-medium tracking-wide text-muted uppercase">{m.label}</dt>
                <dd className="mt-1 font-medium text-ink">{m.value}</dd>
              </Card>
            ))}
          </dl>
        )}

        {(liveUrl || cs?.appStoreUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {liveUrl && (
              <Button href={liveUrl} target="_blank" rel="noopener noreferrer">
                {t.visitWebsite}
              </Button>
            )}
            {cs?.appStoreUrl && (
              <Button
                href={cs.appStoreUrl}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                arrow
              >
                {t.viewAppStore}
              </Button>
            )}
          </div>
        )}

        <ProjectCover
          project={project}
          sizes="(min-width: 1200px) 1136px, 100vw"
          priority
          className="mt-10 aspect-[16/10] rounded-3xl border border-ink/10"
        />

        <div className="mt-6">
          {cs?.overview.trim() && (
            <Section title={t.sections.overview}>
              <p className={prose}>
                <LangText text={cs.overview} />
              </p>
            </Section>
          )}

          {cs?.challenge.trim() && (
            <Section title={t.sections.challenge}>
              <p className={prose}>
                <LangText text={cs.challenge} />
              </p>
            </Section>
          )}

          {cs && cs.whatIDid.length > 0 && (
            <Section title={t.sections.whatIDid}>
              <ul className="max-w-[44rem] space-y-4">
                {cs.whatIDid.map((item) => (
                  <li key={item} className="flex gap-4 text-lg leading-relaxed text-ink">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] size-2 shrink-0 rounded-full bg-brand"
                    />
                    <span>
                      <LangText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {cs?.result.trim() && (
            <Section title={t.sections.result}>
              <p className={prose}>
                <LangText text={cs.result} />
              </p>
            </Section>
          )}

          {gallery.length > 0 && (
            <Section title={t.sections.gallery}>
              <Gallery images={gallery} title={project.title} />
            </Section>
          )}
        </div>

        {/* Next project */}
        <Reveal>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-10 block rounded-3xl focus-visible:outline-offset-4"
          >
            <Card className="flex items-center gap-6 p-4 transition-[border-color,box-shadow] duration-300 group-hover:border-brand/30 group-hover:shadow-[0_16px_40px_-20px_rgb(0_87_255/0.35)] sm:p-5">
              <ProjectCover
                project={next}
                sizes="160px"
                className="hidden aspect-[4/3] w-40 shrink-0 rounded-2xl sm:block"
              />
              <div className="min-w-0 flex-1 space-y-2 px-2 py-2 sm:px-0">
                <p className="text-sm font-medium text-muted">{t.nextProject}</p>
                <p className="text-h3 transition-colors group-hover:text-brand">{next.title}</p>
                <ProjectChips project={next} />
              </div>
              <span
                aria-hidden="true"
                className="hidden size-12 shrink-0 items-center justify-center rounded-full border border-ink/15 text-xl transition-all duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white sm:inline-flex"
              >
                →
              </span>
            </Card>
          </Link>
        </Reveal>
      </Container>
    </main>
  );
}
