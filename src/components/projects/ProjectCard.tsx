import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowRight } from "@/components/ui/Icons";
import { StatusPill, TagList } from "@/components/ui/primitives";

/** Large card for featured projects. The whole card links to the case study. */
export function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  const shots = project.images.slice(0, 3);
  return (
    <article className="group relative grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-fg-muted">{String(index + 1).padStart(2, "0")}</span>
          <StatusPill status={project.status} />
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-tight text-fg">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1 font-serif text-xl italic text-fg-secondary">{project.tagline}</p>
        <p className="mt-4 font-mono text-xs text-accent">
          {project.role} <span className="text-fg-muted">· {project.period}</span>
        </p>
        <p className="mt-5 text-[15px] leading-relaxed text-fg-secondary">{project.overview.split(". ")[0]}.</p>
        <ul className="mt-6 space-y-2.5 text-sm text-fg-secondary">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-[9px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
        {project.metric && (
          <p className="mt-6 text-sm text-fg-muted">
            <span className="text-2xl font-semibold tracking-tight text-fg">{project.metric.value}</span>{" "}
            {project.metric.label}
          </p>
        )}
        <div className="mt-auto pt-8">
          <TagList items={project.stack.slice(0, 6)} label={`${project.name} technologies`} />
          <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors group-hover:text-accent">
            Read case study
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </p>
        </div>
      </div>

      <div className="relative border-t border-line bg-elevated/60 lg:border-l lg:border-t-0">
        {shots.length > 0 ? (
          <div className="flex h-[340px] items-start justify-center gap-3 overflow-hidden px-6 pt-10 sm:h-[420px] sm:gap-4 sm:px-8 lg:h-full">
            {shots.map((img, i) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 160px, 30vw"
                className={`w-[30%] max-w-[170px] rounded-t-xl border border-b-0 border-line-strong object-cover object-top shadow-xl shadow-black/40 transition-transform duration-300 group-hover:-translate-y-1 ${
                  i === 1 ? "" : "mt-10"
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="flex h-full flex-col justify-center gap-3 p-6 font-mono text-[13px] leading-6 sm:p-9">
            <p className="text-fg-muted">
              <span className="text-accent">❯</span> tree {project.slug}/architecture
            </p>
            <ul className="space-y-1.5 text-fg-secondary">
              {project.architecture.map((a, i) => (
                <li key={a} className="flex gap-2">
                  <span className="shrink-0 text-line-strong" aria-hidden="true">
                    {i === project.architecture.length - 1 ? "└─" : "├─"}
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-fg-muted">Screenshots will be added when the product opens to the public.</p>
          </div>
        )}
      </div>
    </article>
  );
}

/** Compact card for the secondary project grid. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-strong hover:bg-elevated has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent">
      <div className="flex items-start justify-between gap-4">
        <StatusPill status={project.status} />
        <ArrowRight size={16} className="text-fg-muted transition-[color,transform] group-hover:translate-x-1 group-hover:text-accent" />
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-fg">
        <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
          {project.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-fg-secondary">{project.tagline}</p>
      <p className="mt-3 font-mono text-xs text-fg-muted">
        {project.role} · {project.period}
        {project.team && ` · ${project.team}`}
      </p>
      <ul className="mt-5 flex-1 space-y-2 text-sm text-fg-secondary">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="mt-[9px] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <TagList items={project.stack.slice(0, 5)} label={`${project.name} technologies`} />
      </div>
    </article>
  );
}
