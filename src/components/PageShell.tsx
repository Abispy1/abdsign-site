import type { ReactNode } from "react";

export default function PageShell({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">{title}</h1>
      <div className="space-y-4">{children}</div>
    </main>
  );
}
