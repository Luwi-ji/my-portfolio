import { beyond } from "@/content/profile";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/primitives";

export default function Beyond() {
  return (
    <Section id="beyond" className="border-t border-line">
      <SectionHeader id="beyond" index="06" command="ls ~/community" title="Beyond engineering" />
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {beyond.map((b) => (
          <li key={b.title} className="border-t border-line pt-5">
            <p className="font-mono text-xs text-fg-muted">
              {b.date} · {b.role}
            </p>
            <h3 className="mt-2 font-medium text-fg">
              {b.href ? (
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 hover:text-accent"
                >
                  {b.title}
                  <ArrowUpRight size={14} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                b.title
              )}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{b.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
