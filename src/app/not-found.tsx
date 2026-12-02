import type { Metadata } from "next";
import Button from "@/components/Button";
import Container from "@/components/Container";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { notFoundPage as t, seo } from "@/content/site";

// Exported as out/404.html, which Cloudflare Pages serves for unknown URLs.
// No canonical URL: a 404 isn't a real page and shouldn't point search engines anywhere.
export const metadata: Metadata = {
  title: t.title,
  description: seo.notFound,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 items-center py-20 md:py-28">
        <Container>
          <p className="font-mono text-sm text-brand">404</p>
          <h1 className="mt-4 max-w-3xl text-h1">{t.heading}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted md:text-xl">{t.text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={t.home.href}>{t.home.label}</Button>
            <Button href={t.work.href} variant="secondary" arrow>
              {t.work.label}
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
