import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { beyond, credentials, education, experience, skillGroups } from "@/content/profile";
import { projects } from "@/content/projects";
import { links, profile } from "@/content/site";
import { ArrowRight, ArrowUpRight, Download, GitHub, LinkedIn, Mail, MapPin } from "@/components/ui/Icons";
import { ButtonLink, Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.title}: experience, projects, skills, education, and certifications.`,
  alternates: { canonical: "/resume" },
};

/** Projects already covered by an experience entry are not repeated. */
const resumeProjects = projects.filter((p) => !experience.some((e) => e.project === p.slug));

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="break-inside-avoid">
      <h2 className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
        {title}
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  return (
    <Container className="py-12 sm:py-20">
      <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs text-fg-muted">
            <span className="text-accent">❯</span> cat resume.md
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-none tracking-tight text-fg sm:text-6xl">Resume</h1>
          <p className="mt-4 max-w-md text-fg-secondary">
            A readable version of my resume. Download the PDF for applications.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={profile.resume} variant="primary" download="Lowel-Jay-Rubino-Resume.pdf">
            <Download size={16} />
            Download PDF
          </ButtonLink>
          <ButtonLink href={profile.resume} external>
            Open PDF
            <ArrowUpRight size={14} />
          </ButtonLink>
        </div>
      </header>

      <article
        aria-label={`${profile.name} resume`}
        className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface/95 shadow-2xl shadow-black/40"
      >
        <div className="border-b border-line px-6 py-8 sm:px-10 sm:py-10">
          <p className="font-mono text-xs text-accent">
            &gt;_{profile.handle}
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{profile.name}</p>
          <p className="mt-1 font-serif text-xl italic text-fg-secondary">{profile.title}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-secondary">
            <li className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-fg-muted" />
              {profile.location}
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-accent">
                <Mail size={14} className="text-fg-muted" />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
                <LinkedIn size={14} className="text-fg-muted" />
                in/lowel-rubino
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
                <GitHub size={14} className="text-fg-muted" />
                Luwi-ji
              </a>
            </li>
          </ul>
        </div>

        <div className="grid lg:grid-cols-[1fr_20rem]">
          <div className="space-y-12 px-6 py-10 sm:px-10">
            <Block title="Experience">
              <ol className="space-y-9">
                {experience.map((e) => (
                  <li key={`${e.org}-${e.role}`} className="break-inside-avoid">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="font-semibold text-fg">{e.role}</h3>
                      <p className="shrink-0 font-mono text-xs text-fg-muted">{e.period}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-accent">
                      {e.project ? (
                        <Link href={`/projects/${e.project}`} className="hover:underline">
                          {e.org}
                        </Link>
                      ) : (
                        e.org
                      )}
                    </p>
                    <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-fg-secondary">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span className="mt-[11px] h-px w-2.5 shrink-0 bg-line-strong" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 font-mono text-xs text-fg-muted">{e.stack.join(" · ")}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block title="Projects">
              <ol className="space-y-7">
                {resumeProjects.map((p) => (
                  <li key={p.slug} className="break-inside-avoid">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="font-semibold text-fg">
                        <Link href={`/projects/${p.slug}`} className="hover:text-accent">
                          {p.name}
                        </Link>
                        <span className="font-normal text-fg-muted"> · {p.tagline}</span>
                      </h3>
                      <p className="shrink-0 font-mono text-xs text-fg-muted">{p.period}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-fg-secondary">{p.role}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-fg-secondary">{p.contributions[0]}</p>
                    <p className="mt-2 font-mono text-xs text-fg-muted">{p.stack.join(" · ")}</p>
                  </li>
                ))}
              </ol>
            </Block>
          </div>

          <div className="space-y-10 border-t border-line bg-elevated/40 px-6 py-10 sm:px-10 lg:border-l lg:border-t-0 lg:px-8">
            <Block title="Education">
              <p className="font-medium text-fg">{education.degree}</p>
              <p className="mt-1 text-sm text-fg-secondary">{education.school}</p>
              <p className="mt-1 font-mono text-xs text-fg-muted">{education.period}</p>
              <ul className="mt-2 text-sm text-fg-secondary">
                {education.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </Block>

            <Block title="Skills">
              <dl className="space-y-4">
                {skillGroups.map((g) => (
                  <div key={g.label}>
                    <dt className="text-sm font-medium text-fg">{g.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-fg-secondary">{g.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block title="Certifications">
              <ul className="space-y-3">
                {credentials.map((c) => (
                  <li key={c.title}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group text-sm text-fg hover:text-accent"
                    >
                      {c.title}
                      <ArrowUpRight size={12} className="ml-1 inline text-fg-muted group-hover:text-accent" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <p className="font-mono text-xs text-fg-muted">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Leadership & community">
              <ul className="space-y-3">
                {beyond.map((b) => (
                  <li key={b.title}>
                    {b.href ? (
                      <a href={b.href} target="_blank" rel="noopener noreferrer" className="group text-sm text-fg hover:text-accent">
                        {b.title}
                        <ArrowUpRight size={12} className="ml-1 inline text-fg-muted group-hover:text-accent" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <p className="text-sm text-fg">{b.title}</p>
                    )}
                    <p className="font-mono text-xs text-fg-muted">
                      {b.role} · {b.date}
                    </p>
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </div>
      </article>

      <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface/95 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="font-semibold text-fg">Interested in working together?</p>
          <p className="mt-1 text-sm text-fg-secondary">Email is the fastest way to reach me.</p>
        </div>
        <ButtonLink href="/#contact" variant="primary">
          Get in touch
          <ArrowRight size={16} />
        </ButtonLink>
      </div>
    </Container>
  );
}
