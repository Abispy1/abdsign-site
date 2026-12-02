import type { Metadata } from "next";
import type { ReactNode } from "react";
import Card from "@/components/Card";
import Container from "@/components/Container";
import CopyButton from "@/components/CopyButton";
import CvButton from "@/components/CvButton";
import { icons } from "@/components/icons";
import LocalTime from "@/components/LocalTime";
import StatusPill from "@/components/StatusPill";
import { contactPage as t, hero, seo, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: t.title,
  description: seo.contact,
  path: "/contact",
});

/** One contact method: icon, label, the value as a link, and optional extra actions */
function ContactCard({
  icon,
  label,
  value,
  href,
  external = false,
  children,
}: {
  icon: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  children?: ReactNode;
}) {
  return (
    <Card className="flex h-full flex-col gap-5 p-6">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-10 items-center justify-center rounded-full bg-brand-soft text-brand"
        >
          <span className="size-[18px] [&>svg]:size-full">{icons[icon]}</span>
        </span>
        <span className="text-sm font-medium tracking-wide text-muted uppercase">{label}</span>
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-lg font-medium [overflow-wrap:anywhere] text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
        >
          {value}
        </a>
        {children}
      </div>
    </Card>
  );
}

export default function ContactPage() {
  return (
    <main className="flex-1 py-12 md:py-20">
      <Container>
        <header className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill label={hero.status} />
            <LocalTime timeZone={site.timeZone} label={hero.timeLabel} />
          </div>
          <h1 className="text-h1">{t.heading}</h1>
          <p className="text-lg text-muted md:text-xl">{t.intro}</p>
          <CvButton variant="primary" />
        </header>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          <li className="sm:col-span-2 lg:col-span-1">
            <ContactCard icon="Email" label={t.emailLabel} value={site.email} href={`mailto:${site.email}`}>
              <CopyButton
                text={site.email}
                label={t.copy}
                copiedLabel={t.copied}
                ariaLabel={t.copyEmailLabel}
                announcement={t.copiedAnnouncement}
              />
            </ContactCard>
          </li>
          <li>
            <ContactCard
              icon="WhatsApp"
              label={t.whatsappLabel}
              value={site.whatsapp.display}
              href={site.whatsapp.href}
              external
            />
          </li>
          {site.socials.map((s) => (
            <li key={s.label}>
              <ContactCard icon={s.label} label={s.label} value={s.handle} href={s.href} external />
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
