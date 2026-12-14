type Cell = { day: number; state?: "reserved" | "pending" | "blocked" };

// October starts on a Thursday: three leading blanks, then the month.
const cells: Cell[] = [
  ...Array.from({ length: 3 }, () => ({ day: 0, state: "blocked" as const })),
  ...Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const state =
      [4, 5, 6, 11, 18, 19, 25].includes(day)
        ? ("reserved" as const)
        : [7, 12, 20, 26].includes(day)
          ? ("pending" as const)
          : undefined;
    return { day, state };
  }),
];

const ledger = [
  { date: "Oct 04", ref: "REF-0913", guest: "M. Cruz", amount: "₱4,500", state: "Verified" },
  { date: "Oct 07", ref: "REF-0918", guest: "A. Reyes", amount: "₱6,200", state: "Review" },
  { date: "Oct 11", ref: "REF-0924", guest: "L. Santos", amount: "₱3,800", state: "Verified" },
  { date: "Oct 18", ref: "REF-0931", guest: "J. Dela Cruz", amount: "₱7,100", state: "Verified" },
];

const flow = [
  { step: "Reservation hold", guard: "Overlaps rejected by a PostgreSQL exclusion constraint" },
  { step: "Payment proof", guard: "Duplicate references and re-used images detected server-side" },
  { step: "Staff verification", guard: "Writes only through functions guarded by row-level security" },
  { step: "Ledger entry", guard: "Append-only, balanced, integer centavos" },
];

/**
 * Fal-premiere's reservation desk drawn as real markup: the availability grid,
 * the append-only ledger, and the four-step workflow both panels enforce.
 */
export default function BookingStage() {
  return (
    <div className="rounded-lg border border-line bg-surface p-3 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-2 pb-4">
        <p className="eyebrow text-fg-muted">Interface preview · reservation desk</p>
        <p className="eyebrow text-fg-muted">Sunrise Villa · October</p>
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        {/* Calendar */}
        <div className="flex flex-col rounded-md border border-line bg-bg p-4 sm:p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-fg">Availability</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 eyebrow text-fg-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Held
              </span>
              <span className="flex items-center gap-1.5 eyebrow text-fg-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden="true" />
                Review
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 font-mono text-[10px] text-fg-muted">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={`${d}-${i}`} className="pb-1 text-center">
                {d}
              </span>
            ))}
            {cells.map((c, i) =>
              c.day === 0 ? (
                <span key={`pad-${i}`} aria-hidden="true" />
              ) : (
                <span
                  key={c.day}
                  className={`flex h-9 items-center justify-center rounded text-[11px] tabular-nums ${
                    c.state === "reserved"
                      ? "bg-accent/15 text-fg ring-1 ring-inset ring-accent/50"
                      : c.state === "pending"
                        ? "bg-warn/10 text-fg ring-1 ring-inset ring-warn/40"
                        : "text-fg-muted ring-1 ring-inset ring-line"
                  }`}
                >
                  {c.day}
                </span>
              ),
            )}
          </div>

          <dl className="mt-auto flex items-baseline justify-between gap-4 border-t border-line pt-3 text-[11px]">
            <dt className="eyebrow text-fg-muted">Booked this month</dt>
            <dd className="font-mono tabular-nums text-fg">7 held · 4 review</dd>
          </dl>
        </div>

        {/* Ledger */}
        <div className="flex flex-col rounded-md border border-line bg-bg p-4 sm:p-5 lg:col-span-2">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-medium text-fg">Payment ledger</p>
            <p className="eyebrow text-fg-muted">Append-only</p>
          </div>

          <ul className="mt-4 space-y-0">
            {ledger.map((row) => (
              <li key={row.ref} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 last:border-b-0">
                <div className="min-w-0">
                  <p className="truncate text-[13px] text-fg">{row.guest}</p>
                  <p className="font-mono text-[10.5px] text-fg-muted">
                    {row.date} · {row.ref}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[13px] tabular-nums text-fg">{row.amount}</p>
                  <p className={`font-mono text-[10.5px] ${row.state === "Verified" ? "text-accent" : "text-warn"}`}>
                    {row.state}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-baseline justify-between border-t border-line pt-3">
            <p className="eyebrow text-fg-muted">Balanced</p>
            <p className="text-sm tabular-nums text-fg">₱21,600</p>
          </div>
        </div>
      </div>

      {/* The workflow the two panels enforce. */}
      <ol className="mt-4 grid gap-x-8 border-t border-line pt-5 md:grid-cols-4">
        {flow.map((f, i) => (
          <li key={f.step} className="relative flex gap-3 py-3 md:block md:py-0">
            <span className="font-mono text-[10.5px] text-accent">{String(i + 1).padStart(2, "0")}</span>
            <div className="md:mt-2">
              <p className="text-[13px] font-medium leading-snug text-fg">{f.step}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-fg-muted md:text-[12px]">{f.guard}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
