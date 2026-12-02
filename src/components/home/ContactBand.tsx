import Button from "@/components/Button";
import Card from "@/components/Card";
import Container from "@/components/Container";
import CvButton from "@/components/CvButton";
import Reveal from "@/components/Reveal";
import { contact, site } from "@/content/site";

export default function ContactBand() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <Reveal>
          <Card className="px-6 py-12 sm:px-10 md:px-16 md:py-20">
            <h2 id="contact-title" className="max-w-[16ch] text-h1">
              {contact.title}
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-block text-[clamp(1.25rem,0.9rem+2vw,2.5rem)] font-medium [overflow-wrap:anywhere] text-brand underline decoration-brand/30 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-brand"
            >
              {site.email}
            </a>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`mailto:${site.email}`}>{contact.emailCta}</Button>
              <CvButton variant="secondary" />
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
