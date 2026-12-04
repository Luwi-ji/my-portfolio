import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { revealDelay, StackList, StatusLabel } from "@/components/ui/primitives";

/** Phone screenshots set in device frames on a quiet stage, staggered for depth. */
function PhoneStage({ project }: { project: Project }) {
  const offsets = ["lg:mt-16", "lg:mt-0", "lg:mt-24", "lg:mt-8"];
  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex snap-x gap-4 overflow-x-auto px-6 pt-10 [scrollbar-width:none] sm:gap-6 sm:px-10 sm:pt-12 lg:justify-center lg:overflow-visible lg:px-12">
        {project.images.map((img, i) => (
          <div
            key={img.src}
            className={`w-[58%] shrink-0 snap-center sm:w-[36%] lg:w-[21%] ${offsets[i % offsets.length]} transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/feature:-translate-y-2`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="rounded-[26px] border border-line-strong bg-black p-[7px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 36vw, 58vw"
                className="h-auto w-full rounded-[20px]"
              />
            </div>
          </div>
        ))}
      </div>
      {/* Fade the phones into the stage floor instead of hard-cropping them. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface to-transparent" aria-hidden="true" />
    </div>
  );
}

const flow = [
  { step: "Reservation hold", guard: "Overlaps rejected by a PostgreSQL exclusion constraint" },
  { step: "Payment proof", guard: "Duplicate references and re-used images detected server-side" },
  { step: "Staff verification", guard: "Writes only through functions guarded by row-level security" },
  { step: "Ledger entry", guard: "Append-only, balanced, integer centavos" },
];

/**
 * The implemented Fal-premiere workflow, drawn as a pipeline: one continuous
 * track with a node per step, horizontal on desktop and vertical on mobile.
 */
function FlowStage() {
  return (
    <div className="rounded-lg border border-line bg-surface px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="eyebrow text-fg-muted">Implemented workflow</p>
        <p className="eyebrow text-fg-muted">Booking → verified payment</p>
      </div>

      <ol className="mt-12 grid md:grid-cols-4 md:gap-x-8">
        {flow.map((f, i) => {
          const last = i === flow.length - 1;
          return (
            <li key={f.step} className={`group/step relative pl-9 md:pl-0 ${last ? "" : "pb-10 md:pb-0"}`}>
              {/* Vertical track (mobile) */}
              {!last && <span className="absolute bottom-0 left-[5px] top-4 w-px bg-line-strong md:hidden" aria-hidden="true" />}

              {/* Node + horizontal track (desktop) */}
              <div className="absolute left-0 top-1 flex h-3 items-center md:static md:-mr-5 md:mb-8" aria-hidden="true">
                <span className="relative flex h-[11px] w-[11px] shrink-0 items-center justify-center rounded-full border border-accent bg-bg transition-colors duration-300 group-hover/step:bg-accent">
                  <span className="h-[3px] w-[3px] rounded-full bg-accent" />
                </span>
                {!last && (
                  <span className="ml-3 hidden flex-1 items-center md:flex">
                    <span className="h-px flex-1 bg-line-strong" />
                    <ArrowRight size={12} className="-ml-1 text-fg-muted" />
                  </span>
                )}
              </div>

              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-3 text-lg font-medium tracking-[-0.015em] text-fg">{f.step}</p>
              <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-fg-secondary">{f.guard}</p>
            </li>
          );
        })}
      </ol>

      <p className="mt-12 border-t border-line pt-5 text-sm text-fg-muted">
        Screenshots will be added when the product opens to the public.
      </p>
    </div>
  );
}

export default function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const live = project.links.find((l) => l.kind === "live");
  const hasPhones = project.images.length > 0;
  const href = `/projects/${project.slug}`;

  const meta = [
    { k: "Role", v: project.role },
    { k: "Period", v: project.period },
    ...(project.metric ? [{ k: "Traction", v: `${project.metric.value} ${project.metric.label}` }] : []),
  ];

  return (
    <article className="group/feature" aria-labelledby={`feature-${project.slug}`}>
      <div data-reveal>{hasPhones ? <PhoneStage project={project} /> : <FlowStage />}</div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start" data-reveal style={revealDelay(80)}>
          <div className="flex items-center gap-5">
            <span className="font-serif text-5xl leading-none text-fg-muted">{String(index + 1).padStart(2, "0")}</span>
            <StatusLabel status={project.status} />
          </div>
          <h3 id={`feature-${project.slug}`} className="mt-6 text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-fg">
            <Link href={href} className="transition-colors hover:text-accent">
              {project.name}
            </Link>
          </h3>
          <p className="mt-3 font-serif text-2xl italic text-fg-secondary">{project.tagline}</p>
        </div>

        <div className="lg:col-span-6" data-reveal style={revealDelay(140)}>
          <p className="text-lede text-fg-secondary">{project.overview.split(". ")[0]}.</p>
          <ul className="mt-8 border-t border-line">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-4 border-b border-line py-3.5 text-[15px] text-fg">
                <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="eyebrow text-fg-muted">{m.k}</dt>
                <dd className="mt-1.5 text-sm text-fg">{m.v}</dd>
              </div>
            ))}
          </dl>
          <StackList items={project.stack.slice(0, 7)} label={`${project.name} technologies`} className="mt-8" />
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={href} className="group/cta inline-flex items-center gap-2 text-sm font-medium text-fg">
              <span className="link-u">Read the case study</span>
              <ArrowRight size={16} className="transition-transform duration-300 group-hover/cta:translate-x-1" />
            </Link>
            {live && (
              <a href={live.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-fg-secondary hover:text-fg">
                <span className="link-u">{live.label}</span>
                <ArrowUpRight size={14} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
