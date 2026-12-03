import { links, profile } from "@/content/site";
import { ArrowRight, Download, GitHub, LinkedIn, MapPin } from "@/components/ui/Icons";
import { ButtonLink, Container } from "@/components/ui/primitives";

const session: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["lowel-jay rubino  (luwiji)"] },
  { cmd: "cat focus.txt", out: ["full-stack engineering", "ai / ml engineering", "cybersecurity"] },
  { cmd: "ls ~/building", out: ["studiskarte/   fal-premiere/"] },
];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid gap-14 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-28">
        <div className="animate-fade-up">
          <p className="flex items-center gap-2 text-sm text-fg-muted">
            <MapPin size={15} />
            {profile.location}
          </p>
          <h1 id="home-title" className="mt-6 text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-fg">
            {profile.name}
          </h1>
          <p className="mt-5 font-serif text-2xl italic text-fg-secondary sm:text-3xl">{profile.title}</p>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" variant="primary">
              View projects
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href={profile.resume} download>
              <Download size={16} />
              Download resume
            </ButtonLink>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-fg-muted transition-colors hover:text-fg"
              >
                <LinkedIn size={18} />
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-fg-muted transition-colors hover:text-fg"
              >
                <GitHub size={18} />
              </a>
            </div>
          </div>
        </div>

        <figure
          className="animate-fade-up rounded-xl border border-line bg-surface/90 shadow-2xl shadow-black/50 [animation-delay:120ms]"
          aria-label="Terminal summary"
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="ml-3 font-mono text-xs text-fg-muted">~/luwiji — zsh</span>
          </div>
          <div className="space-y-4 p-5 font-mono text-[13px] leading-6 sm:p-6">
            {session.map((s) => (
              <div key={s.cmd}>
                <p className="text-fg">
                  <span className="text-accent">❯</span> {s.cmd}
                </p>
                {s.out.map((line) => (
                  <p key={line} className="text-fg-muted">
                    {line}
                  </p>
                ))}
              </div>
            ))}
            <p className="text-fg">
              <span className="text-accent">❯</span>{" "}
              <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-fg-secondary" aria-hidden="true" />
            </p>
          </div>
          <figcaption className="border-t border-line px-5 py-3 text-xs text-fg-muted sm:px-6">
            Currently: founder at Studiskarte · co-founder at Fal-premiere · AI/ML intern at Wika PH
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
