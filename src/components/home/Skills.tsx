import Image from "next/image";
import { credentials, skillGroups } from "@/content/profile";
import { ArrowUpRight } from "@/components/ui/Icons";
import { revealDelay, Section } from "@/components/ui/primitives";

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Capabilities" title="The tools I reach for.">
      <dl className="border-t border-line">
        {skillGroups.map((g, i) => (
          <div key={g.label} className="grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:gap-x-8 lg:py-10" data-reveal style={revealDelay(i * 40)}>
            <dt className="lg:col-span-3">
              <span className="eyebrow text-fg-muted">{g.label}</span>
              <span className="ml-2 font-mono text-[11px] text-fg-muted">{String(g.items.length).padStart(2, "0")}</span>
            </dt>
            <dd className="lg:col-span-9">
              <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.35rem,2.3vw,2rem)] leading-snug tracking-[-0.025em]">
                {g.items.map((s, j) => (
                  <li key={s} className="text-fg transition-colors duration-200 hover:text-accent">
                    {s}
                    {j < g.items.length - 1 && (
                      <span className="ml-3 font-serif text-line-strong" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-24 grid gap-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-3" data-reveal>
          <h3 id="credentials" className="eyebrow text-fg-muted">
            Certifications
          </h3>
          <p className="mt-3 max-w-[28ch] text-sm text-fg-secondary">Verifiable on Credly.</p>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:col-span-9 xl:grid-cols-4" data-reveal style={revealDelay(80)}>
          {credentials.map((c) => (
            <li key={c.title} className="bg-bg">
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-surface"
              >
                <div className="flex items-start justify-between">
                  <Image src={c.badge} alt="" width={64} height={64} className="h-12 w-12 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105" />
                  <ArrowUpRight size={14} className="text-fg-muted transition-colors group-hover:text-accent" />
                </div>
                <p className="mt-8 font-medium leading-snug text-fg">{c.title}</p>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                  {c.issuer} · {c.date}
                </p>
                <span className="sr-only"> (verify on Credly, opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
