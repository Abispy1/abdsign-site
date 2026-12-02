import Link from "next/link";
import Button from "@/components/Button";
import Container from "@/components/Container";
import MobileMenu from "@/components/MobileMenu";
import Wordmark from "@/components/Wordmark";
import { cvHref, navItems } from "@/components/nav";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bg/85 backdrop-blur-md">
      <Container className="relative flex h-16 items-center gap-6">
        <Link href="/" aria-label="ABDSIGN home" className="shrink-0 py-2">
          <Wordmark size="sm" />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink transition-colors hover:bg-ink/[0.06]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <Button href={cvHref} size="sm">
            Download CV
          </Button>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
