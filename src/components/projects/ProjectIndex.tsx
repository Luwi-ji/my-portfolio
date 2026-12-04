"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/content/projects";
import { ArrowRight } from "@/components/ui/Icons";

/** Editorial index of secondary projects with a category filter. */
export default function ProjectIndex({ projects, offset }: { projects: Project[]; offset: number }) {
  const categories = ["All", ...new Set(projects.flatMap((p) => p.categories))] as ("All" | ProjectCategory)[];
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
        <h3 className="eyebrow text-fg-muted">More work · {projects.length}</h3>
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-6 gap-y-2">
          {categories.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length;
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={active}
                className={`relative pb-1 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-fg after:transition-transform after:duration-500 after:ease-[var(--ease-out-expo)] ${
                  active ? "text-fg after:scale-x-100" : "text-fg-muted after:scale-x-0 hover:text-fg"
                }`}
              >
                {c}
                <sup className="ml-0.5 font-mono text-[10px] text-fg-muted">{count}</sup>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>

      <ol>
        {visible.map((p) => (
          <li key={p.slug} className="animate-page border-b border-line">
            <Link
              href={`/projects/${p.slug}`}
              className="group -mx-3 grid gap-y-2 px-3 py-7 transition-colors duration-300 hover:bg-surface/60 md:grid-cols-12 md:items-baseline md:gap-x-8"
            >
              {/* Rail: same columns as section indexes and experience dates. */}
              <span className="flex items-baseline justify-between gap-4 font-mono text-[11px] text-fg-muted md:col-span-3 md:justify-start">
                <span>{String(offset + projects.indexOf(p) + 1).padStart(2, "0")}</span>
                <span>{p.period}</span>
              </span>
              <span className="text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-fg transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5 md:col-span-4 md:text-[2rem]">
                {p.name}
              </span>
              <span className="text-[15px] text-fg-secondary md:col-span-3">{p.tagline}</span>
              <span className="eyebrow flex items-center justify-between gap-4 text-fg-muted md:col-span-2">
                {p.role}
                <ArrowRight
                  size={16}
                  className="shrink-0 -translate-x-2 text-accent opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:opacity-100 max-md:hidden"
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
