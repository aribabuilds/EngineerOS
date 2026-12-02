"use client";

import { useCycle } from "@/components/ui/useCycle";

/** Proof changelog: one line highlighted at a time, cycling every 2.2s. */
export default function Changelog({ title, note, lines }: { title: string; note: string; lines: string[] }) {
  const { ref, n } = useCycle<HTMLDivElement>(2200);
  const active = n % lines.length;
  return (
    <div ref={ref} className="glass glass-dark mono glass-sm px-4 py-3.5 text-[13px]">
      <div className="mb-2.5 flex items-center justify-between gap-3 text-[12px] tracking-[0.08em]">
        <span className="text-ink2">{title}</span>
        <span className="text-muted">{note}</span>
      </div>
      <ul>
        {lines.map((line, i) => {
          const on = i === active;
          return (
            <li
              key={line}
              className="log-line flex gap-2 py-[3px]"
              style={{ opacity: on ? 1 : 0.6, color: on ? "#fff" : "var(--text-sec)" }}
            >
              <span aria-hidden="true" className={on ? "text-tick" : "text-muted"}>
                {on ? "▸" : "✓"}
              </span>
              <span>{line}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
