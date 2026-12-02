import { icons } from "@/components/icons";
import { profile, site } from "@/content/site";


/** Round icon buttons for the socials in site.ts plus email */
export default function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    ...site.socials.map((s) => ({ ...s, icon: s.label, external: true })),
    { label: profile.emailLabel, href: `mailto:${site.email}`, icon: "Email", external: false },
  ];

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            aria-label={l.label}
            title={l.label}
            {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white"
          >
            <span aria-hidden="true" className="size-[18px] [&>svg]:size-full">
              {icons[l.icon]}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
