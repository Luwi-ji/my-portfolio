import { ArrowRight } from "@/components/ui/Icons";
import { Container } from "@/components/ui/primitives";

const services = [
  {
    title: "Web product builds",
    body: "Full-stack applications in Next.js, TypeScript, and PostgreSQL, with the schema, auth, and interface built together. Studiskarte went from an empty repository to a live PWA with listings, messaging, and moderation.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    title: "AI features",
    body: "Retrieval-augmented chat grounded in your own content, including the retrieval, the evaluation, and the backend wiring to ship it. I am building one for Wika PH's Messenger support right now.",
    stack: ["RAG", "FastAPI", "Qdrant"],
  },
  {
    title: "Security review",
    body: "Vulnerability assessment and hardening for small teams: what is exposed, what it would cost you, and the order to fix it in.",
    stack: ["Nessus", "Linux", "Auth"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative border-y border-line bg-surface/40 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs text-accent">02</p>
            <p className="mt-3 eyebrow text-fg-muted">What I take on</p>
          </div>

          <div className="lg:col-span-9">
            <h2 id="services-title" className="text-h2 max-w-[20ch] text-fg">
              Three kinds of work, one person accountable.
            </h2>
            <p className="mt-8 max-w-[58ch] text-lede text-fg-secondary">
              I work directly with the people who own the product. No handoff between a strategist and a developer: the
              same person scopes it, builds it, and is there when it goes live.
            </p>

            <ol className="mt-16 border-t border-line">
              {services.map((s, i) => (
                <li key={s.title} className="grid gap-6 border-b border-line py-10 lg:grid-cols-12 lg:gap-x-8">
                  <p className="font-mono text-xs text-accent lg:col-span-1">{String(i + 1).padStart(2, "0")}</p>

                  <div className="lg:col-span-8">
                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-fg sm:text-[1.75rem]">{s.title}</h3>
                    <p className="mt-3 max-w-[62ch] text-[15.5px] leading-relaxed text-fg-secondary">{s.body}</p>
                  </div>

                  <div className="lg:col-span-3 lg:text-right">
                    <p className="eyebrow text-fg-muted">Stack</p>
                    <ul className="mt-3 space-y-1 font-mono text-xs text-fg-secondary" aria-label={`${s.title} technologies`}>
                      {s.stack.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href="#contact"
              className="group mt-12 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent"
            >
              <span className="link-u">Tell me what you are building</span>
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
