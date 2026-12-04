import { education } from "@/content/profile";
import { profile } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/primitives";

const facts = [
  { label: "Education", value: `${education.degree}, ${education.school}`, sub: `${education.period} · ${education.notes.join(" · ")}` },
  { label: "Based in", value: profile.location },
  { label: "Building", value: "Studiskarte, Fal-premiere" },
  { label: "Focus", value: "Full-stack engineering, AI/ML, cybersecurity" },
];

export default function About() {
  return (
    <Section id="about" className="border-t border-line">
      <SectionHeader id="about" index="01" command="cat about.md" title="Engineer by training, builder by habit." />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div className="space-y-5 text-base leading-relaxed text-fg-secondary sm:text-lg">
          <p>
            I study Computer Science at the Technological University of the Philippines – Manila, and I spend most of my
            time outside class shipping software. I like owning a problem from the first conversation to the production
            database: understanding the people involved, designing the system, and writing the code that runs it.
          </p>
          <p>
            That is how <span className="text-fg">Studiskarte</span> started: a marketplace for students, built
            end to end and now live with real users. With <span className="text-fg">Fal-premiere</span>, I co-founded a
            property management and booking platform and lead its full-stack architecture. Running these products
            taught me to treat access control, data integrity, and safety as product features, not afterthoughts.
          </p>
          <p>
            Alongside product work, I am an AI/ML engineering intern building a retrieval-augmented support chatbot,
            and my cybersecurity internship focused on vulnerability assessment and network security. Earlier, as
            UI/UX designer for Google Developer Groups on Campus at TUP Manila, I designed the chapter&apos;s website.
            Those threads come together in the kind of software I want to build: practical, secure, and useful to the
            people who depend on it.
          </p>
        </div>
        <dl className="divide-y divide-line self-start rounded-xl border border-line bg-surface">
          {facts.map((f) => (
            <div key={f.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted sm:pt-0.5">{f.label}</dt>
              <dd className="text-sm text-fg">
                {f.value}
                {f.sub && <span className="mt-1 block text-xs text-fg-muted">{f.sub}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
