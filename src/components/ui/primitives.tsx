import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/** Stagger helper for [data-reveal] elements. */
export const revealDelay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/**
 * Home page section on a 12-column editorial grid: a sticky index rail on the
 * left (cols 1–3) and the headline in cols 4–12. Children render full width so
 * each section can compose its own layout against the same grid.
 */
export function Section({
  id,
  index,
  label,
  title,
  lede,
  aside,
  children,
  className = "",
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-32 lg:py-40 ${className}`}>
      <Container>
        <div className="border-t border-line pt-6">
          <header className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="flex items-baseline gap-4 lg:col-span-3 lg:block" data-reveal>
              <p className="font-mono text-xs text-accent">{index}</p>
              <p className="eyebrow text-fg-muted lg:mt-3">{label}</p>
            </div>
            <div className="lg:col-span-9" data-reveal style={revealDelay(80)}>
              <h2 id={`${id}-title`} className="text-h2 max-w-[18ch] text-fg">
                {title}
              </h2>
              {(lede || aside) && (
                <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                  {lede && <p className="text-lede max-w-[56ch] text-fg-secondary">{lede}</p>}
                  {aside}
                </div>
              )}
            </div>
          </header>
          <div className="mt-16 sm:mt-20">{children}</div>
        </div>
      </Container>
    </section>
  );
}

const buttonBase =
  "group/btn inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-[background-color,border-color,color] duration-200";

const buttonVariants = {
  primary: "bg-fg text-bg hover:bg-accent",
  secondary: "border border-line-strong text-fg hover:border-fg-muted hover:bg-surface",
} as const;

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: keyof typeof buttonVariants;
  external?: boolean;
};

/** Internal routes use next/link; external links open in a new tab with an announced hint. */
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

/** Technology list set as running mono text instead of boxed chips. */
export function StackList({ items, label, className = "" }: { items: string[]; label: string; className?: string }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-fg-muted ${className}`}>
      {items.map((t, i) => (
        <li key={t} className="whitespace-nowrap">
          {t}
          {i < items.length - 1 && (
            <span className="ml-2 text-line-strong" aria-hidden="true">
              /
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function StatusLabel({ status, className = "" }: { status: string; className?: string }) {
  const tone = status.startsWith("Live")
    ? "bg-accent shadow-[0_0_0_3px_rgba(94,227,161,0.15)]"
    : status === "In development" || status === "Ongoing"
      ? "bg-warn"
      : "bg-fg-muted";
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-secondary ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${tone}`} aria-hidden="true" />
      {status}
    </span>
  );
}
