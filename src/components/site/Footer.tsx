import Link from "next/link";
import { links, profile } from "@/content/site";
import { Container } from "@/components/ui/primitives";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-4 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-mono text-fg-secondary">
            <span className="text-accent">&gt;_</span>
            {profile.handle}
          </span>
          <span className="mx-2 text-line-strong">·</span>© {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a className="hover:text-fg" href={`mailto:${profile.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="hover:text-fg" href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-fg" href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="hover:text-fg" href={links.tryhackme} target="_blank" rel="noopener noreferrer">
              TryHackMe
            </a>
          </li>
          <li>
            <Link className="hover:text-fg" href="/resume">
              Resume
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
