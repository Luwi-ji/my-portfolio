import Link from "next/link";
import { links, profile } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { Container, revealDelay } from "@/components/ui/primitives";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import LocalTime from "./LocalTime";

const channels = [
  { label: "LinkedIn", value: "in/lowel-rubino", href: links.linkedin, external: true },
  { label: "GitHub", value: "Luwi-ji", href: links.github, external: true },
  { label: "Resume", value: "Read online", href: "/resume", external: false },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pt-40">
      <Container>
        <div className="border-t border-line pt-6">
          <div className="flex items-baseline gap-4" data-reveal>
            <p className="font-mono text-xs text-accent">07</p>
            <p className="eyebrow text-fg-muted">Contact</p>
          </div>

          <h2 id="contact-title" className="mt-12 text-[clamp(3rem,10vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-fg" data-reveal style={revealDelay(60)}>
            Let’s build
            <br />
            <span className="font-serif font-normal italic tracking-[-0.03em] text-fg-secondary">something useful.</span>
          </h2>

          <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-6" data-reveal style={revealDelay(120)}>
              <p className="text-lede max-w-[46ch] text-fg-secondary">
                Recruiters, engineering teams, and founders working on real problems: I&apos;d like to hear from you.
                Email is the fastest way to reach me.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-10 inline-flex max-w-full items-center gap-3 break-all text-[clamp(1.35rem,3vw,2.4rem)] font-medium tracking-[-0.03em] text-fg"
              >
                <span className="link-u">{profile.email}</span>
                <ArrowUpRight size={24} className="shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <CopyEmail email={profile.email} />
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
                  Manila · <LocalTime />
                </p>
              </div>

              <ul className="mt-14 border-t border-line">
                {channels.map((c) => {
                  const cls = "group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:text-accent";
                  const body = (
                    <>
                      <span className="eyebrow w-24 text-fg-muted">{c.label}</span>
                      <span className="flex-1 text-lg tracking-[-0.01em] text-fg transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">
                        {c.value}
                      </span>
                      {c.external ? (
                        <ArrowUpRight size={16} className="text-fg-muted group-hover:text-accent" />
                      ) : (
                        <ArrowRight size={16} className="text-fg-muted group-hover:text-accent" />
                      )}
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.external ? (
                        <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {body}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={c.href} className={cls}>
                          {body}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-5 lg:col-start-8" data-reveal style={revealDelay(180)}>
              <p className="eyebrow mb-8 text-fg-muted">Or send a message</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
