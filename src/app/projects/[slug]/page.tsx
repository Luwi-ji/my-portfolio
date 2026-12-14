import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHub } from "@/components/ui/Icons";
import { Container, StackList, StatusLabel } from "@/components/ui/primitives";
import BookingStage from "@/components/projects/BookingStage";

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

/** One chapter of the case study: numbered rail on the left, prose on the right. */
function Chapter({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="grid scroll-mt-24 gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-x-8 lg:py-16"
    >
      <div className="lg:col-span-3">
        <p className="font-mono text-xs text-accent">{String(n).padStart(2, "0")}</p>
        <h2 id={`${id}-h`} className="mt-2 eyebrow text-fg-muted">
          {title}
        </h2>
      </div>
      <div className="space-y-5 text-[16px] leading-[1.75] text-fg-secondary lg:col-span-8">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((i) => (
        <li key={i} className="flex gap-4 border-b border-line py-4">
          <span className="mt-3 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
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

  const chapters = [
    "overview",
    "problem",
    "role",
    "architecture",
    "stack",
    ...(project.challenges.length > 0 ? ["challenges"] : []),
    "outcomes",
    "links",
  ];
  const num = (id: string) => chapters.indexOf(id) + 1;

  const meta = [
    { k: "Role", v: project.role },
    { k: "Period", v: project.period },
    ...(project.team ? [{ k: "Context", v: project.team }] : []),
    ...(project.metric ? [{ k: "Traction", v: `${project.metric.value} ${project.metric.label}` }] : []),
  ];

  return (
    <article>
      <Container className="pb-16 pt-10 sm:pt-14">
        <Link href="/#projects" className="group inline-flex items-center gap-2 eyebrow text-fg-muted hover:text-fg">
          <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          All work
        </Link>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
          <span className="font-mono text-xs text-accent">{String(idx + 1).padStart(2, "0")}</span>
          <StatusLabel status={project.status} />
        </div>

        <h1 className="mt-8 animate-fade-up text-[clamp(2.9rem,8.5vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-fg">{project.name}</h1>
        <p className="mt-6 max-w-[30ch] animate-fade-up font-serif text-[clamp(1.6rem,3vw,2.6rem)] italic leading-tight text-fg-secondary [animation-delay:100ms]">
          {project.tagline}
        </p>

        <dl className={`mt-14 grid grid-cols-2 border-t border-line ${meta.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {meta.map((m) => (
            <div key={m.k} className="border-b border-line py-5 pr-4 lg:border-b-0">
              <dt className="eyebrow text-fg-muted">{m.k}</dt>
              <dd className="mt-2 text-sm text-fg">{m.v}</dd>
            </div>
          ))}
        </dl>

        {project.links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-colors duration-200 ${
                  l.kind === "live" ? "bg-fg text-bg hover:bg-accent" : "border border-line-strong text-fg hover:border-fg-muted hover:bg-surface"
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

      {project.images.length > 0 ? (
        <Container className="pb-8">
          <ul
            className={
              phoneShots
                ? "flex snap-x gap-4 overflow-x-auto rounded-lg border border-line bg-surface p-6 [scrollbar-width:none] sm:grid sm:grid-cols-4 sm:gap-6 sm:overflow-visible sm:p-10"
                : "grid gap-6 md:grid-cols-2 [&>li:first-child]:md:col-span-2"
            }
          >
            {project.images.map((img, i) => (
              <li key={img.src} className={phoneShots ? "w-[62%] shrink-0 snap-center sm:w-auto" : ""}>
                <figure>
                  <div
                    className={
                      phoneShots
                        ? "rounded-[24px] border border-line-strong bg-black p-[6px]"
                        : "overflow-hidden rounded-lg border border-line bg-surface"
                    }
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      priority={i === 0}
                      sizes={phoneShots ? "(min-width: 640px) 22vw, 62vw" : "(min-width: 768px) 50vw, 100vw"}
                      className={phoneShots ? "h-auto w-full rounded-[18px]" : "h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] hover:scale-[1.015]"}
                    />
                  </div>
                  {img.caption && <figcaption className="mt-3 eyebrow text-fg-muted">{img.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      ) : project.slug === "fal-premiere" ? (
        <Container className="pb-8">
          <BookingStage />
        </Container>
      ) : null}

      <Container className="pb-24 pt-8">
        <Chapter id="overview" n={num("overview")} title="Overview">
          <p className="text-lede text-fg">{project.overview}</p>
        </Chapter>
        <Chapter id="problem" n={num("problem")} title="Problem">
          <p>{project.problem}</p>
        </Chapter>
        <Chapter id="role" n={num("role")} title="My role">
          <p className="eyebrow text-fg-muted">What I personally built and owned</p>
          <Bullets items={project.contributions} />
          {project.teamContributions && (
            <p className="border-l-2 border-line-strong pl-5 text-[15px]">
              <span className="eyebrow mb-2 block text-fg-muted">Team context</span>
              {project.teamContributions}
            </p>
          )}
        </Chapter>
        <Chapter id="architecture" n={num("architecture")} title="Architecture">
          <Bullets items={project.architecture} />
        </Chapter>
        <Chapter id="stack" n={num("stack")} title="Technology">
          <StackList items={project.stack} label={`${project.name} technologies`} className="text-sm text-fg-secondary" />
        </Chapter>
        {project.challenges.length > 0 && (
          <Chapter id="challenges" n={num("challenges")} title="Engineering challenges">
            <div className="grid gap-10 md:grid-cols-2">
              {project.challenges.map((c, i) => (
                <div key={c.title}>
                  <p className="font-mono text-[11px] text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-lg font-medium tracking-[-0.01em] text-fg">{c.title}</h3>
                  <p className="mt-2 text-[15px]">{c.body}</p>
                </div>
              ))}
            </div>
          </Chapter>
        )}
        <Chapter id="outcomes" n={num("outcomes")} title="Outcomes">
          <Bullets items={project.outcomes} />
        </Chapter>
        <Chapter id="links" n={num("links")} title="Links">
          {project.links.length > 0 ? (
            <ul className="space-y-2">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fg">
                    <span className="link-u">{l.label}</span>
                    <ArrowUpRight size={14} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>The source code and a demo are not publicly available.</p>
          )}
        </Chapter>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[42ch] text-[15px] text-fg-secondary">
            Building something in this territory? I take on scoped builds and reviews directly with the people who own
            the product.
          </p>
          <Link
            href="/#contact"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            <span className="link-u">Start a project</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <Link href={`/projects/${next.slug}`} className="group mt-14 block border-t border-line pt-8">
          <span className="eyebrow text-fg-muted">Next case study</span>
          <span className="mt-4 flex items-center justify-between gap-6">
            <span className="text-[clamp(2.4rem,7vw,6rem)] font-semibold leading-none tracking-[-0.045em] text-fg transition-colors duration-300 group-hover:text-accent">
              {next.name}
            </span>
            <ArrowRight size={36} className="shrink-0 text-fg-muted transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 group-hover:text-accent" />
          </span>
          <span className="mt-3 block font-serif text-xl italic text-fg-secondary">{next.tagline}</span>
        </Link>
      </Container>
    </article>
  );
}
