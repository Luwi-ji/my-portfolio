import Link from "next/link";
import { experience } from "@/content/profile";
import { ArrowRight } from "@/components/ui/Icons";
import { Section } from "@/components/ui/primitives";

export default function Experience() {
  return (
    <Section id="experience" index="03" label="Experience" title="Where I’ve been building.">
      <ol className="border-t border-line">
        {experience.map((e) => (
          <li key={`${e.org}-${e.role}`} className="grid gap-6 border-b border-line py-12 lg:grid-cols-12 lg:gap-x-8 lg:py-16" data-reveal>
            <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block">
              <p className="font-mono text-xs text-fg-secondary">{e.period}</p>
              {e.current && (
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent lg:mt-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Current
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-[-0.02em] text-fg">{e.org}</h3>
              <p className="mt-3 text-base font-medium text-fg-secondary">{e.role}</p>
              <p className="mt-6 max-w-[60ch] text-[15.5px] leading-relaxed text-fg">{e.summary}</p>
              <ul className="mt-5 max-w-[62ch] space-y-3 text-[15px] leading-relaxed text-fg-secondary">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-4">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-3 lg:items-end lg:text-right">
              <div>
                <p className="eyebrow text-fg-muted">Stack</p>
                <ul className="mt-3 space-y-1 font-mono text-xs text-fg-secondary" aria-label={`${e.org} technologies`}>
                  {e.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              {e.project && (
                <Link href={`/projects/${e.project}`} className="group inline-flex items-center gap-2 text-sm text-fg">
                  <span className="link-u">Case study</span>
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
