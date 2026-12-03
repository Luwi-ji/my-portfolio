import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHub } from "@/components/ui/Icons";
import { Container, StatusPill, TagList } from "@/components/ui/primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const description = `${project.tagline}. ${project.role}. ${project.overview.split(". ")[0]}.`;
  return {
    title: `${project.name} — case study`,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.name} — ${project.tagline}`, description, url: `/projects/${project.slug}` },
  };
}

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 id={`${id}-h`} className="flex items-baseline gap-3 text-lg font-semibold text-fg">
        <span className="font-mono text-xs font-normal text-accent">{String(n).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-fg-secondary sm:text-base">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[11px] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const phoneShots = project.images.length > 0 && project.images[0].height > project.images[0].width;

  const blocks = [
    { id: "overview", title: "Overview" },
    { id: "problem", title: "Problem" },
    { id: "role", title: "My role" },
    { id: "architecture", title: "Architecture" },
    { id: "stack", title: "Technology stack" },
    ...(project.challenges.length > 0 ? [{ id: "challenges", title: "Engineering challenges" }] : []),
    { id: "outcomes", title: "Outcomes" },
    { id: "links", title: "Links" },
  ];
  const num = (id: string) => blocks.findIndex((b) => b.id === id) + 1;

  return (
    <article>
      <header className="border-b border-line">
        <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
          <Link href="/#projects" className="group inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
            All projects
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <StatusPill status={project.status} />
            <span className="font-mono text-xs text-fg-muted">case-study/{project.slug}</span>
          </div>
          <h1 className="mt-5 text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-none tracking-[-0.03em] text-fg">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-2xl italic text-fg-secondary sm:text-3xl">{project.tagline}</p>
          <dl className="mt-10 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">Role</dt>
              <dd className="mt-1.5 text-fg">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">Period</dt>
              <dd className="mt-1.5 text-fg">{project.period}</dd>
            </div>
            {project.team && (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">Context</dt>
                <dd className="mt-1.5 text-fg">{project.team}</dd>
              </div>
            )}
            {project.metric && (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">Traction</dt>
                <dd className="mt-1.5 text-fg">
                  {project.metric.value} {project.metric.label}
                </dd>
              </div>
            )}
          </dl>
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                    l.kind === "live"
                      ? "bg-accent text-bg hover:bg-accent-strong"
                      : "border border-line-strong bg-surface text-fg hover:border-fg-muted"
                  }`}
                >
                  {l.kind === "github" && <GitHub size={16} />}
                  {l.label}
                  <ArrowUpRight size={14} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          )}
        </Container>
      </header>

      {project.images.length > 0 && (
        <div className="border-b border-line bg-surface">
          <Container className="py-10 sm:py-14">
            <ul
              className={
                phoneShots
                  ? "flex snap-x gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:overflow-visible"
                  : "grid gap-6 md:grid-cols-2 [&>li:first-child]:md:col-span-2"
              }
            >
              {project.images.map((img, i) => (
                <li key={img.src} className={phoneShots ? "w-[62%] shrink-0 snap-start sm:w-auto" : ""}>
                  <figure>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      priority={i === 0}
                      sizes={phoneShots ? "(min-width: 640px) 25vw, 62vw" : "(min-width: 768px) 50vw, 100vw"}
                      className="w-full rounded-lg border border-line-strong bg-bg"
                    />
                    {img.caption && <figcaption className="mt-3 text-xs text-fg-muted">{img.caption}</figcaption>}
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[12rem_1fr] lg:gap-20">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ol className="sticky top-24 space-y-2 text-sm">
            {blocks.map((b, i) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="flex gap-3 text-fg-muted transition-colors hover:text-fg">
                  <span className="font-mono text-xs leading-5">{String(i + 1).padStart(2, "0")}</span>
                  {b.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <Block id="overview" n={num("overview")} title="Overview">
            <p>{project.overview}</p>
          </Block>
          <Block id="problem" n={num("problem")} title="Problem">
            <p>{project.problem}</p>
          </Block>
          <Block id="role" n={num("role")} title="My role">
            <p className="font-mono text-xs text-fg-muted">What I personally built and owned</p>
            <Bullets items={project.contributions} />
            {project.teamContributions && (
              <p className="rounded-lg border border-line bg-surface p-4 text-sm">
                <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">Team context · </span>
                {project.teamContributions}
              </p>
            )}
          </Block>
          <Block id="architecture" n={num("architecture")} title="Architecture">
            <Bullets items={project.architecture} />
          </Block>
          <Block id="stack" n={num("stack")} title="Technology stack">
            <TagList items={project.stack} label={`${project.name} technologies`} />
          </Block>
          {project.challenges.length > 0 && (
            <Block id="challenges" n={num("challenges")} title="Engineering challenges">
              <div className="space-y-6">
                {project.challenges.map((c) => (
                  <div key={c.title}>
                    <h3 className="font-medium text-fg">{c.title}</h3>
                    <p className="mt-1.5">{c.body}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}
          <Block id="outcomes" n={num("outcomes")} title="Outcomes">
            <Bullets items={project.outcomes} />
          </Block>
          <Block id="links" n={num("links")} title="Links">
            {project.links.length > 0 ? (
              <ul className="space-y-2">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                    >
                      {l.label}
                      <ArrowUpRight size={14} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p>The source code and a demo are not publicly available.</p>
            )}
          </Block>

          <Link
            href={`/projects/${next.slug}`}
            className="group mt-6 flex items-center justify-between gap-6 rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
          >
            <span>
              <span className="block font-mono text-xs text-fg-muted">Next case study</span>
              <span className="mt-1 block text-lg font-semibold text-fg group-hover:text-accent">{next.name}</span>
            </span>
            <ArrowRight size={20} className="text-fg-muted transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </article>
  );
}
