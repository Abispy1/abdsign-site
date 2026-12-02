import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/free-kits", label: "Free Kits" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-foreground/10">
      <nav className="mx-auto flex max-w-4xl items-center gap-6 px-4 py-4">
        <Link href="/" className="font-semibold">
          ABDSIGN
        </Link>
        <ul className="ml-auto flex gap-4 text-sm">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
