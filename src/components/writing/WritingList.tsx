"use client";

import { useState } from "react";
import { articles, writingCategories, type WritingCategory } from "@/content/writing";
import ArticleRow from "./ArticleRow";

const available = writingCategories.filter((c) => articles.some((a) => a.category === c));
const topics = [...new Set(articles.map((a) => a.topic))];

export default function WritingList() {
  const [category, setCategory] = useState<WritingCategory | "All">("All");
  const [topic, setTopic] = useState<string>("All");

  const visible = articles.filter(
    (a) => (category === "All" || a.category === category) && (topic === "All" || a.topic === topic),
  );
  const groups = (["Lab", "Article"] as const)
    .map((kind) => ({ kind, items: visible.filter((a) => a.kind === kind) }))
    .filter((g) => g.items.length > 0);

  const chip = (active: boolean) =>
    `relative pb-1 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-fg after:transition-transform after:duration-500 after:ease-[var(--ease-out-expo)] ${
      active ? "text-fg after:scale-x-100" : "text-fg-muted after:scale-x-0 hover:text-fg"
    }`;

  return (
    <div>
      <div className="space-y-4">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-x-6 gap-y-2">
          {(["All", ...available] as const).map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>
              {c}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {["All", ...topics].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={`font-mono text-xs ${topic === t ? "text-accent" : "text-fg-muted hover:text-fg"} px-1.5 py-1`}
            >
              #{t.toLowerCase().replace(/\s+/g, "-")}
            </button>
          ))}
        </div>
        <p className="text-xs text-fg-muted">
          Coming as I publish them: {writingCategories.filter((c) => !available.includes(c)).join(", ")}.
        </p>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} entries
      </p>
      {groups.map((g) => (
        <section key={g.kind} className="mt-12">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-fg-muted">
            {g.kind === "Lab" ? "Hands-on labs" : "Articles"} · {g.items.length}
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {g.items.map((a) => (
              <li key={a.href}>
                <ArticleRow article={a} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {groups.length === 0 && <p className="mt-12 text-fg-secondary">No entries match these filters yet.</p>}
    </div>
  );
}
