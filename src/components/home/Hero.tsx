import { links, profile } from "@/content/site";
import { ArrowDown, ArrowRight, GitHub, LinkedIn } from "@/components/ui/Icons";
import { ButtonLink, Container } from "@/components/ui/primitives";
import BackgroundNetwork from "@/components/site/BackgroundNetwork";
import LocalTime from "./LocalTime";

const session: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["lowel-jay rubino — luwiji"] },
  { cmd: "cat focus.txt", out: ["full-stack · ai/ml · security"] },
  {
    cmd: "ls ~/building",
    out: ["studiskarte/   live · 51–100 users", "fal-premiere/  booking + ledger", "wika-ph/       rag support bot"],
  },
];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative isolate">
      {/* Node field is the hero's own ground; it does not follow the page down. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <BackgroundNetwork />
      </div>

      <Container className="flex min-h-[calc(100svh-4rem)] flex-col pb-8 pt-10 sm:pt-14">
        {/* Meta row */}
        <div className="grid animate-fade-up grid-cols-2 gap-y-2 border-b border-line pb-4 eyebrow text-fg-muted lg:grid-cols-12 lg:gap-x-8">
          <p className="lg:col-span-3">{profile.title}</p>
          <p className="text-right lg:col-span-3 lg:text-left">{profile.location}</p>
          <p className="hidden lg:col-span-3 lg:block">
            <LocalTime />
          </p>
          <p className="hidden text-right lg:col-span-3 lg:block">Portfolio / 2026</p>
        </div>

        {/* Name */}
        <h1
          id="home-title"
          className="text-display mt-10 animate-fade-up text-fg [animation-delay:80ms] sm:mt-14 lg:mt-16"
        >
          <span className="block">Lowel-Jay</span>
          <span className="block font-serif font-normal italic tracking-[-0.035em] text-fg-secondary">
            Rubino
            <span
              className="ml-[0.06em] inline-block h-[0.62em] w-[0.09em] translate-y-[0.04em] animate-blink bg-accent align-baseline"
              aria-hidden="true"
            />
          </span>
        </h1>

        <div className="mt-10 grid flex-1 gap-12 sm:mt-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="animate-fade-up [animation-delay:180ms] lg:col-span-6 xl:col-span-5">
            <p className="text-lede max-w-[46ch] text-fg-secondary">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" variant="primary">
                View selected work
                <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="#contact">Start a project</ButtonLink>
              <div className="flex items-center">
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center text-fg-muted transition-colors hover:text-fg"
                >
                  <LinkedIn size={18} />
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center text-fg-muted transition-colors hover:text-fg"
                >
                  <GitHub size={18} />
                </a>
              </div>
            </div>

            <p className="mt-6 flex items-center gap-2.5 eyebrow text-fg-muted">
              <span className="relative flex h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(94,227,161,0.15)]" aria-hidden="true" />
              Open to freelance and contract work
            </p>
          </div>

          <figure
            aria-label="Terminal summary"
            className="animate-fade-up self-start border border-line bg-surface/90 [animation-delay:280ms] lg:col-span-5 lg:col-start-8 lg:rounded-lg"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] text-fg-muted">
              <span>~/luwiji</span>
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-line-strong" />
                <span className="h-2 w-2 rounded-full bg-line-strong" />
                <span className="h-2 w-2 rounded-full bg-line-strong" />
              </span>
            </div>
            <div className="space-y-3.5 p-5 font-mono text-[12.5px] leading-6">
              {session.map((s) => (
                <div key={s.cmd}>
                  <p className="text-fg">
                    <span className="text-accent">❯</span> {s.cmd}
                  </p>
                  {s.out.map((line) => (
                    <p key={line} className="whitespace-pre text-fg-muted">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </figure>
        </div>

        <a
          href="#about"
          className="group mt-6 flex items-center justify-between border-t border-line pt-4 eyebrow text-fg-muted transition-colors hover:text-fg"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </Container>
    </section>
  );
}
