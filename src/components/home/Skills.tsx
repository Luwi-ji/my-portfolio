import Image from "next/image";
import { credentials, skillGroups } from "@/content/profile";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/primitives";

export default function Skills() {
  return (
    <Section id="skills" className="border-t border-line">
      <SectionHeader id="skills" index="04" command="cat stack.yml" title="Skills & credentials" />
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((g) => (
          <div key={g.label} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr] md:gap-10">
            <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted md:pt-1.5">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-fg transition-colors hover:border-line-strong"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <h3 id="credentials" className="mb-6 mt-20 font-mono text-xs uppercase tracking-wider text-fg-muted">
        Certifications
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {credentials.map((c) => (
          <li key={c.title}>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-elevated"
            >
              <Image src={c.badge} alt="" width={64} height={64} className="h-14 w-14" />
              <p className="mt-5 font-medium leading-snug text-fg">{c.title}</p>
              <p className="mt-1 text-sm text-fg-muted">
                {c.issuer} · {c.date}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs text-fg-secondary group-hover:text-accent">
                Verify on Credly
                <ArrowUpRight size={12} />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
