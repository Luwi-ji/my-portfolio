import Link from "next/link";
import { links, profile } from "@/content/site";
import { ArrowRight, ArrowUpRight, File, GitHub, LinkedIn, Mail } from "@/components/ui/Icons";
import { Section, SectionHeader } from "@/components/ui/primitives";
import ContactForm from "./ContactForm";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", value: "in/lowel-rubino", href: links.linkedin, Icon: LinkedIn, external: true },
  { label: "GitHub", value: "Luwi-ji", href: links.github, Icon: GitHub, external: true },
];

export default function Contact() {
  return (
    <Section id="contact" className="border-t border-line">
      <SectionHeader
        id="contact"
        index="07"
        command="./contact.sh"
        title="Let's build something useful."
        lede="I'm glad to hear from recruiters, engineering teams, and founders working on real problems. Email is the fastest way to reach me."
      />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="min-w-0">
          <ul className="divide-y divide-line border-y border-line">
            {channels.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 py-4"
                >
                  <Icon size={18} className="text-fg-muted transition-colors group-hover:text-accent" />
                  <span className="w-20 font-mono text-xs uppercase tracking-wider text-fg-muted">{label}</span>
                  <span className="min-w-0 flex-1 truncate text-fg group-hover:text-accent">{value}</span>
                  <ArrowUpRight size={16} className="text-fg-muted" />
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
            <li>
              <Link href="/resume" className="group flex items-center gap-4 py-4">
                <File size={18} className="text-fg-muted transition-colors group-hover:text-accent" />
                <span className="w-20 font-mono text-xs uppercase tracking-wider text-fg-muted">Resume</span>
                <span className="flex-1 text-fg group-hover:text-accent">View resume</span>
                <ArrowRight size={16} className="text-fg-muted" />
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-sm text-fg-muted">Based in {profile.location} (UTC+8).</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
