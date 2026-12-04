import type { Article } from "@/content/writing";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function ArticleRow({ article }: { article: Article }) {
  return (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[3.75rem_1fr_auto] items-baseline gap-4 py-5 transition-colors duration-300 hover:bg-surface/60 sm:grid-cols-[4.5rem_1fr_11rem_auto] sm:px-3"
    >
      <span className="font-mono text-[11px] text-fg-muted">
        {article.kind === "Lab" ? "lab" : "no"}.{String(article.number).padStart(3, "0")}
      </span>
      <span className="text-[15px] text-fg transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 sm:text-lg sm:tracking-[-0.01em]">
        {article.title}
      </span>
      <span className="hidden font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted sm:block">{article.topic}</span>
      <ArrowUpRight size={16} className="text-fg-muted transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
