import { beyond } from "@/content/profile";
import { ArrowUpRight } from "@/components/ui/Icons";
import { revealDelay, Section } from "@/components/ui/primitives";

export default function Beyond() {
  return (
    <Section id="beyond" index="06" label="Beyond engineering" title="Community, stages, and recognition.">
      <ul className="grid border-l border-t border-line md:grid-cols-2 xl:grid-cols-3">
        {beyond.map((b, i) => {
          const inner = (
            <>
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                  {b.date} · {b.role}
                </p>
                {b.href && (
                  <ArrowUpRight size={14} className="shrink-0 text-fg-muted transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                )}
              </div>
              <h3 className="mt-8 text-xl font-medium leading-snug tracking-[-0.015em] text-fg">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{b.body}</p>
            </>
          );
          return (
            <li key={b.title} className="border-b border-r border-line" data-reveal style={revealDelay((i % 3) * 60)}>
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener noreferrer" className="group block h-full p-6 transition-colors duration-300 hover:bg-surface sm:p-8">
                  {inner}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <div className="h-full p-6 sm:p-8">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
