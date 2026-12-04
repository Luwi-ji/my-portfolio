import Image from "next/image";
import { education } from "@/content/profile";
import { profile } from "@/content/site";
import { revealDelay, Section } from "@/components/ui/primitives";

const facts = [
  { label: "Education", value: "BS Computer Science", sub: `TUP Manila · ${education.period}` },
  { label: "Recognition", value: education.notes[0] },
  { label: "Building", value: "Studiskarte, Fal-premiere" },
  { label: "Based in", value: profile.location },
];

export default function About() {
  return (
    <Section id="about" index="01" label="About" title="Engineer by training, builder by habit.">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <figure className="max-w-sm lg:col-span-3 lg:max-w-none" data-reveal>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-md bg-surface">
            <Image
              src="/images/lowel.webp"
              alt="Portrait of Lowel-Jay Rubino"
              fill
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="object-cover grayscale-[85%] transition-[filter,transform] duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] group-hover:grayscale-0"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" aria-hidden="true" />
          </div>
          <figcaption className="mt-4 flex flex-col gap-1 eyebrow">
            <span className="text-fg-secondary">{profile.name}</span>
            <span className="text-fg-muted">Founder, Studiskarte</span>
          </figcaption>
        </figure>

        <div className="lg:col-span-9 lg:col-start-4">
          <blockquote className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.015em] text-fg" data-reveal>
            “I like owning a problem from the first conversation to the production database.”
          </blockquote>

          <div className="mt-12 grid gap-8 text-[15.5px] leading-[1.75] text-fg-secondary md:grid-cols-2" data-reveal style={revealDelay(100)}>
            <p>
              I study Computer Science at the Technological University of the Philippines – Manila and spend most of my
              time outside class shipping software. <span className="text-fg">Studiskarte</span> began that way: a
              student marketplace I built end to end, now live with real users. With{" "}
              <span className="text-fg">Fal-premiere</span>, I co-founded a property booking platform and lead its
              full-stack architecture.
            </p>
            <p>
              Running products taught me to treat access control, data integrity, and safety as features, not
              afterthoughts. I&apos;m an AI/ML engineering intern building a retrieval-augmented support chatbot, my
              cybersecurity internship focused on vulnerability assessment, and as UI/UX designer for GDG on Campus
              TUP Manila I designed the chapter&apos;s website.
            </p>
          </div>

          <dl className="mt-14 grid grid-cols-2 border-t border-line md:grid-cols-4" data-reveal style={revealDelay(160)}>
            {facts.map((f) => (
              <div key={f.label} className="border-b border-line py-5 pr-4 md:border-b-0">
                <dt className="eyebrow text-fg-muted">{f.label}</dt>
                <dd className="mt-2 text-sm text-fg">
                  {f.value}
                  {f.sub && <span className="mt-1 block text-xs text-fg-muted">{f.sub}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
