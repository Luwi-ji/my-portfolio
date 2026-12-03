import type { Article } from "@/content/writing";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function ArticleRow({ article }: { article: Article }) {
  return (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 py-5 transition-colors sm:grid-cols-[4.5rem_1fr_10rem_auto]"
    >
      <span className="font-mono text-xs text-fg-muted">
        {article.kind === "Lab" ? "lab" : "no"}.{String(article.number).padStart(3, "0")}
      </span>
      <span className="text-[15px] text-fg transition-colors group-hover:text-accent sm:text-base">{article.title}</span>
      <span className="hidden font-mono text-xs text-fg-muted sm:block">{article.topic}</span>
      <ArrowUpRight size={16} className="text-fg-muted transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
