"use client";

import { useState } from "react";
import type { Project, ProjectCategory } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const categories = ["All", ...new Set(projects.flatMap((p) => p.categories))] as ("All" | ProjectCategory)[];
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              filter === c
                ? "border-fg bg-fg text-bg"
                : "border-line-strong text-fg-secondary hover:border-fg-muted hover:text-fg"
            }`}
          >
            {c}
            <span className={`ml-1.5 font-mono text-xs ${filter === c ? "text-bg/60" : "text-fg-muted"}`}>
              {c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug} className="animate-fade-up">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
