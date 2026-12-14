import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { StackList, StatusLabel } from "@/components/ui/primitives";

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

/* ---------- Fal-premiere: the implemented workflow, drawn as its own UI ---------- */

type Cell = { day: number; state?: "reserved" | "pending" | "blocked" };

// October starts on a Thursday: three leading blanks, then the month.
const cells: Cell[] = [
  ...Array.from({ length: 3 }, () => ({ day: 0, state: "blocked" as const })),
  ...Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const state =
      [4, 5, 6, 11, 18, 19, 25].includes(day)
        ? ("reserved" as const)
        : [7, 12, 20, 26].includes(day)
          ? ("pending" as const)
          : undefined;
    return { day, state };
  }),
];

const ledger = [
  { date: "Oct 04", ref: "REF-0913", guest: "M. Cruz", amount: "₱4,500", state: "Verified" },
  { date: "Oct 07", ref: "REF-0918", guest: "A. Reyes", amount: "₱6,200", state: "Review" },
  { date: "Oct 11", ref: "REF-0924", guest: "L. Santos", amount: "₱3,800", state: "Verified" },
  { date: "Oct 18", ref: "REF-0931", guest: "J. Dela Cruz", amount: "₱7,100", state: "Verified" },
];

const flow = [
  { step: "Reservation hold", guard: "Overlaps rejected by a PostgreSQL exclusion constraint" },
  { step: "Payment proof", guard: "Duplicate references and re-used images detected server-side" },
  { step: "Staff verification", guard: "Writes only through functions guarded by row-level security" },
  { step: "Ledger entry", guard: "Append-only, balanced, integer centavos" },
];

function BookingStage() {
  return (
    <div className="rounded-lg border border-line bg-surface p-3 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-2 pb-4">
        <p className="eyebrow text-fg-muted">Interface preview · reservation desk</p>
        <p className="eyebrow text-fg-muted">Sunrise Villa · October</p>
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        {/* Calendar */}
        <div className="flex flex-col rounded-md border border-line bg-bg p-4 sm:p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-fg">Availability</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 eyebrow text-fg-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Held
              </span>
              <span className="flex items-center gap-1.5 eyebrow text-fg-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden="true" />
                Review
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 font-mono text-[10px] text-fg-muted">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={`${d}-${i}`} className="pb-1 text-center">
                {d}
              </span>
            ))}
            {cells.map((c, i) =>
              c.day === 0 ? (
                <span key={`pad-${i}`} aria-hidden="true" />
              ) : (
                <span
                  key={c.day}
                  className={`flex h-9 items-center justify-center rounded text-[11px] tabular-nums ${
                    c.state === "reserved"
                      ? "bg-accent/15 text-fg ring-1 ring-inset ring-accent/50"
                      : c.state === "pending"
                        ? "bg-warn/10 text-fg ring-1 ring-inset ring-warn/40"
                        : "text-fg-muted ring-1 ring-inset ring-line"
                  }`}
                >
                  {c.day}
                </span>
              ),
            )}
          </div>

          <dl className="mt-auto flex items-baseline justify-between gap-4 border-t border-line pt-3 text-[11px]">
            <dt className="eyebrow text-fg-muted">Booked this month</dt>
            <dd className="font-mono tabular-nums text-fg">7 held · 4 review</dd>
          </dl>
        </div>

        {/* Ledger */}
        <div className="flex flex-col rounded-md border border-line bg-bg p-4 sm:p-5 lg:col-span-2">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-medium text-fg">Payment ledger</p>
            <p className="eyebrow text-fg-muted">Append-only</p>
          </div>

          <ul className="mt-4 space-y-0">
            {ledger.map((row) => (
              <li key={row.ref} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
                <div className="min-w-0">
                  <p className="truncate text-[13px] text-fg">{row.guest}</p>
                  <p className="font-mono text-[10.5px] text-fg-muted">
                    {row.date} · {row.ref}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[13px] tabular-nums text-fg">{row.amount}</p>
                  <p className={`font-mono text-[10.5px] ${row.state === "Verified" ? "text-accent" : "text-warn"}`}>
                    {row.state}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-baseline justify-between border-t border-line pt-3">
            <p className="eyebrow text-fg-muted">Balanced</p>
            <p className="text-sm tabular-nums text-fg">₱21,600</p>
          </div>
        </div>
      </div>

      {/* The workflow the two panels enforce. */}
      <ol className="mt-4 grid gap-x-8 border-t border-line pt-5 md:grid-cols-4">
        {flow.map((f, i) => (
          <li key={f.step} className="relative flex gap-3 py-3 md:block md:py-0">
            <span className="font-mono text-[10.5px] text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-[13px] font-medium leading-snug text-fg md:mt-2">{f.step}</p>
            <p className="mt-1 hidden text-[12px] leading-relaxed text-fg-muted md:block">{f.guard}</p>
          </li>
        ))}
      </ol>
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
      <div>{hasPhones ? <PhoneStage project={project} /> : <BookingStage />}</div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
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
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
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

        <div className="lg:col-span-6">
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
        </div>
      </div>
    </article>
  );
}
