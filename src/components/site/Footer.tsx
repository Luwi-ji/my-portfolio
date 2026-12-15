import Link from "next/link";
import { links, navItems, profile } from "@/content/site";
import { Container } from "@/components/ui/primitives";

const external = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "TryHackMe", href: links.tryhackme },
  { label: "Instagram", href: links.instagram },
  { label: "Digital Garden", href: links.garden },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-16">
      <Container>
        <div className="grid gap-10 border-t border-line pt-10 text-sm sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <p className="max-w-[36ch] text-fg-secondary">
              {profile.name} — {profile.title.toLowerCase()} based in {profile.location}.
            </p>
            <a href={`mailto:${profile.email}`} className="link-u mt-4 inline-block text-fg">
              {profile.email}
            </a>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="eyebrow text-fg-muted">Site</p>
            <ul className="mt-2">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link
                    href={n.href}
                    className="block py-3 text-fg-secondary transition-colors hover:text-fg hover:underline hover:underline-offset-4"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="eyebrow text-fg-muted">Elsewhere</p>
            <ul className="mt-2">
              {external.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-3 text-fg-secondary transition-colors hover:text-fg hover:underline hover:underline-offset-4"
                  >
                    {l.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Decorative wordmark drawn as SVG: scales to the container width exactly. */}
        <svg viewBox="0 0 1000 200" className="mt-20 block h-auto w-full select-none" aria-hidden="true" focusable="false">
          <text
            x="0"
            y="150"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            className="font-mono"
            fontSize="200"
            fontWeight="600"
          >
            <tspan fill="rgba(94, 227, 161, 0.25)">&gt;_</tspan>
            <tspan fill="var(--color-elevated)">luwiji</tspan>
          </text>
        </svg>
        <div className="flex flex-col gap-2 border-t border-line py-6 eyebrow text-fg-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.location}</p>
        </div>
      </Container>
    </footer>
  );
}
