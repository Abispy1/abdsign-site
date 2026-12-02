import type { ReactNode } from "react";
import Container from "@/components/Container";

export default function PageShell({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <main className="flex-1 py-16">
      <Container>
        <h1 className="mb-6 text-h1">{title}</h1>
        <div className="space-y-4">{children}</div>
      </Container>
    </main>
  );
}
