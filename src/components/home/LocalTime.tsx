"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-PH", {
  timeZone: "Asia/Manila",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** Live Manila time. Server renders a placeholder; the client fills it in after hydration. */
export default function LocalTime() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time aria-label="Local time in Manila" className="tabular-nums">
      {now ? `${now} PHT` : ""}
    </time>
  );
}
