import type { Metadata } from "next";
import WritingList from "@/components/writing/WritingList";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { ArrowUpRight } from "@/components/ui/Icons";
import { GARDEN_URL } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering journal by Lowel-Jay Rubino: technical articles and hands-on lab write-ups on networking, Linux, and vulnerability scanning.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <Container className="py-16 sm:py-24">
      <header className="mb-14 max-w-2xl">
        <p className="font-mono text-xs text-fg-muted">
          <span className="text-accent">05</span>
          <span className="mx-2 text-line-strong">/</span>$ ls ~/journal
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-fg sm:text-6xl">Engineering journal</h1>
        <p className="mt-5 text-lg leading-relaxed text-fg-secondary">
          I write to understand. Articles and lab notes are published in my Digital Garden, with wikilinks between related
          concepts.
        </p>
        <ButtonLink href={GARDEN_URL} external className="mt-8">
          Open the Digital Garden
          <ArrowUpRight size={14} />
        </ButtonLink>
      </header>
      <WritingList />
    </Container>
  );
}
