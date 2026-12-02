"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export type BackTopic = { slug: string; title: string };

function BackLink({ topic, label }: { topic: BackTopic; label: string }) {
  return (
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
      {label} {topic.title}
    </Link>
  );
}

/** Picks the topic named in ?from= if it's one of this project's topics */
function FromAwareBackLink({ topics, label }: { topics: BackTopic[]; label: string }) {
  const from = useSearchParams().get("from");
  const topic = topics.find((t) => t.slug === from) ?? topics[0];
  return <BackLink topic={topic} label={label} />;
}

/**
 * "← Back to [topic]" on case study pages. Topic pages link here with ?from=<topic-slug>,
 * so the link returns to the topic the visitor came from. Query strings are only known in
 * the browser on a static site, so the static HTML (the Suspense fallback) links to the
 * project's first topic and the browser switches it when ?from= names another one.
 */
export default function BackToTopic({ topics, label }: { topics: BackTopic[]; label: string }) {
  if (topics.length === 0) return null;
  return (
    <Suspense fallback={<BackLink topic={topics[0]} label={label} />}>
      <FromAwareBackLink topics={topics} label={label} />
    </Suspense>
  );
}
