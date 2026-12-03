import { articles, latestArticles, writingCategories } from "@/content/writing";
import ArticleRow from "@/components/writing/ArticleRow";
import { ArrowRight } from "@/components/ui/Icons";
import { ButtonLink, Section, SectionHeader } from "@/components/ui/primitives";

export default function Writing() {
  const counts = writingCategories
    .map((c) => ({ category: c, count: articles.filter((a) => a.category === c).length }))
    .filter((c) => c.count > 0);

  return (
    <Section id="writing" className="border-t border-line">
      <SectionHeader
        id="writing"
        index="05"
        command="tail ~/journal"
        title="Engineering journal"
        lede="Notes and lab write-ups I publish as I learn, starting with a series on networking, Linux, and vulnerability scanning."
        aside={
          <ButtonLink href="/writing" className="self-start md:self-end">
            All writing
            <ArrowRight size={16} />
          </ButtonLink>
        }
      />
      <div className="grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-12">
        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-3" aria-label="Categories">
          {counts.map((c) => (
            <li key={c.category} className="text-sm text-fg-secondary">
              {c.category}
              <span className="ml-2 font-mono text-xs text-fg-muted">{c.count}</span>
            </li>
          ))}
        </ul>
        <ul className="divide-y divide-line border-y border-line">
          {latestArticles.map((a) => (
            <li key={a.href}>
              <ArticleRow article={a} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
