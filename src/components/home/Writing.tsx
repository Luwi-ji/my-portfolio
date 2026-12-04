import { articles, latestArticles, writingCategories } from "@/content/writing";
import ArticleRow from "@/components/writing/ArticleRow";
import { ArrowRight } from "@/components/ui/Icons";
import { ButtonLink, revealDelay, Section } from "@/components/ui/primitives";

export default function Writing() {
  const counts = writingCategories
    .map((c) => ({ category: c, count: articles.filter((a) => a.category === c).length }))
    .filter((c) => c.count > 0);

  return (
    <Section
      id="writing"
      index="05"
      label="Journal"
      title="Notes from learning in public."
      lede="Articles and lab write-ups, starting with a series on networking, Linux, and vulnerability scanning."
      aside={
        <ButtonLink href="/writing" className="shrink-0">
          All {articles.length} entries
          <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
        </ButtonLink>
      }
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-3 lg:flex-col" aria-label="Categories" data-reveal>
          {counts.map((c) => (
            <li key={c.category} className="text-sm text-fg-secondary">
              {c.category}
              <sup className="ml-1 font-mono text-[10px] text-fg-muted">{c.count}</sup>
            </li>
          ))}
        </ul>
        <ul className="border-t border-line lg:col-span-9" data-reveal style={revealDelay(80)}>
          {latestArticles.map((a) => (
            <li key={a.href} className="border-b border-line">
              <ArticleRow article={a} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
