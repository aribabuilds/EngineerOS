"use client";

import { useCycle } from "@/components/ui/useCycle";

const VISIBLE = 4;
const FADE = [0.4, 0.6, 0.8, 1];

/**
 * Simulated pipeline feed: a new line every 2.4s from a fixed list, showing
 * the last four with fading opacity. Labelled "simulated feed" on purpose.
 */
export default function PipelineLog({ title, label, lines }: { title: string; label: string; lines: string[] }) {
  const { ref, n } = useCycle<HTMLDivElement>(2400);
  const end = n + VISIBLE;
  const shown = Array.from({ length: VISIBLE }, (_, i) => {
    const k = end - VISIBLE + i;
    return { key: k, text: lines[k % lines.length] };
  });
  return (
    <div ref={ref} className="glass glass-dark mono glass-sm px-4 py-3.5 text-[13px]">
      <div className="mb-2.5 flex items-center justify-between gap-3 text-[12px] tracking-[0.08em]">
        <span className="text-ink2">{title}</span>
        <span className="text-muted">{label}</span>
      </div>
      <ul aria-live="off" className="min-h-[9.5rem]">
        {shown.map((l, i) => (
          <li key={l.key} className="log-line py-[3px] text-sec" style={{ opacity: FADE[i] }}>
            {l.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
