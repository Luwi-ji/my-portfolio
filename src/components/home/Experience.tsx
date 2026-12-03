import Link from "next/link";
import { experience } from "@/content/profile";
import { ArrowRight } from "@/components/ui/Icons";
import { Section, SectionHeader, TagList } from "@/components/ui/primitives";

export default function Experience() {
  return (
    <Section id="experience" className="border-t border-line">
      <SectionHeader id="experience" index="03" command="git log --roles" title="Experience" />
      <ol className="relative border-l border-line">
        {experience.map((e) => (
          <li key={`${e.org}-${e.role}`} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
            <span
              className={`absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border ${
                e.current ? "border-accent bg-accent" : "border-line-strong bg-bg"
              }`}
              aria-hidden="true"
            />
            <div className="grid gap-6 lg:grid-cols-[13rem_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs text-fg-muted">{e.period}</p>
                {e.current && <p className="mt-2 font-mono text-[11px] text-accent">● current</p>}
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-fg">{e.role}</h3>
                <p className="mt-1 text-fg-secondary">{e.org}</p>
                <p className="mt-4 text-[15px] text-fg-secondary">{e.summary}</p>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-fg-secondary">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <TagList items={e.stack} label={`${e.org} technologies`} />
                  {e.project && (
                    <Link
                      href={`/projects/${e.project}`}
                      className="group inline-flex items-center gap-1.5 text-sm text-fg hover:text-accent"
                    >
                      Case study
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
