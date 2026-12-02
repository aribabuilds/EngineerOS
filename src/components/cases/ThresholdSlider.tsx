"use client";

import { useId, useState } from "react";
import { vountain } from "@/content/site";

/** Illustrative routing: tiles at or above the threshold are filled in, the rest go to a person. */
export default function ThresholdSlider() {
  const t = vountain.specify.threshold;
  const id = useId();
  const [value, setValue] = useState(t.defaultValue);
  const filled = t.sample.filter((c) => c >= value);
  const person = t.sample.filter((c) => c < value);
  const insight = value < 62 ? t.insightLow : value > 78 ? t.insightHigh : t.insightMid;

  const Tiles = ({ items, tone }: { items: number[]; tone: "blue" | "orange" }) => (
    <ul className="mt-3 flex min-h-[40px] flex-wrap gap-1.5">
      {items.map((c, i) => (
        <li
          key={`${c}-${i}`}
          className="mono flex h-9 w-11 items-center justify-center rounded-md text-[12px] text-ink2"
          style={{
            border: `1px solid ${tone === "blue" ? "var(--blue)" : "var(--orange)"}`,
            background: tone === "blue" ? "rgba(59,107,255,.08)" : "rgba(255,138,0,.08)",
          }}
        >
          {c}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="glass flex h-full flex-col p-7">
      <h3 className="h3">{t.title}</h3>
      <p className="mt-3 text-sec">{t.text}</p>
      <div className="mt-6 flex items-center justify-between">
        <label htmlFor={id} className="mono text-[13px] text-muted">
          {t.sliderLabel}
        </label>
        <output htmlFor={id} className="font-heading text-[26px] font-bold text-ink">
          {value}%
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={t.min}
        max={t.max}
        step={1}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="range"
      />
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mono text-[13px] text-tick">
            {t.filledLabel} {filled.length}
          </p>
          <Tiles items={filled} tone="blue" />
        </div>
        <div>
          <p className="mono text-[13px] text-[var(--orange-text)]">
            {t.personLabel} {person.length}
          </p>
          <Tiles items={person} tone="orange" />
        </div>
      </div>
      <p className="mt-6 border-t border-white/[0.08] pt-5 text-sec" aria-live="polite">
        {insight}
      </p>
    </div>
  );
}
