import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "./Icons";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id,
  className = "",
  children,
  labelledBy,
}: {
  id: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy ?? `${id}-title`} className={`py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Section header: mono index + command, editorial title, optional lede. */
export function SectionHeader({
  id,
  index,
  command,
  title,
  lede,
  aside,
}: {
  id: string;
  index: string;
  command: string;
  title: string;
  lede?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-wide text-fg-muted">
          <span className="text-accent">{index}</span>
          <span className="mx-2 text-line-strong">/</span>
          <span aria-hidden="true">$ </span>
          {command}
        </p>
        <h2 id={`${id}-title`} className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-fg sm:text-5xl">
          {title}
        </h2>
        {lede && <p className="mt-4 text-base leading-relaxed text-fg-secondary sm:text-lg">{lede}</p>}
      </div>
      {aside}
    </header>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px";

const buttonVariants = {
  primary: "bg-accent text-bg hover:bg-accent-strong",
  secondary: "border border-line-strong bg-surface text-fg hover:border-fg-muted hover:bg-elevated",
  ghost: "text-fg-secondary hover:text-fg",
} as const;

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: keyof typeof buttonVariants;
  external?: boolean;
};

/** Internal hrefs use next/link; external ones open in a new tab with a visible indicator. */
export function ButtonLink({ href, variant = "secondary", external, className = "", children, ...rest }: ButtonLinkProps) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("/") && !/\.\w+$/.test(href)) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1 text-fg-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-accent ${className}`}
    >
      {children}
      <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded border border-line bg-surface px-2 py-0.5 font-mono text-[11px] leading-5 text-fg-secondary">
      {children}
    </span>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}

const statusTone: Record<string, string> = {
  live: "text-accent border-accent/30 bg-accent-soft",
  progress: "text-warn border-warn/30 bg-warn/10",
  neutral: "text-fg-secondary border-line-strong bg-surface",
};

export function StatusPill({ status }: { status: string }) {
  const tone = status.startsWith("Live")
    ? statusTone.live
    : status === "In development" || status === "Ongoing"
      ? statusTone.progress
      : statusTone.neutral;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
