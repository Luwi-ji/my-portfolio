const GARDEN_URL = "https://digitalgarden-three-sable.vercel.app";

export default function BlogPage() {
  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-2 font-mono text-sm text-accent">/ blog</p>
        <h1 className="text-4xl font-bold text-text-primary">
          My Digital Garden
        </h1>
        <p className="mt-4 text-text-secondary leading-relaxed max-w-lg mx-auto">
          My blog posts and learning notes are published through my Digital
          Garden — with wikilinks, callouts, and syntax highlighting.
        </p>
        <a
          href={GARDEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded bg-accent px-6 py-3 text-sm font-semibold text-surface-base transition-all hover:bg-accent-dim hover:-translate-y-0.5 shadow-lg shadow-accent-glow"
        >
          Visit my Digital Garden
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 21 3" />
          </svg>
        </a>
      </div>
    </div>
  );
}
