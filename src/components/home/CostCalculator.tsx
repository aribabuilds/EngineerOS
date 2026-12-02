"use client";

import { useId, useState } from "react";
import { home } from "@/content/site";

const fmt = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 });

function toNumber(v: string) {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** people × hours × hourly cost × 46 working weeks, live. */
export default function CostCalculator() {
  const c = home.cost;
  const id = useId();
  const [people, setPeople] = useState(String(c.defaults.people));
  const [hours, setHours] = useState(String(c.defaults.hours));
  const [rate, setRate] = useState(String(c.defaults.rate));

  const result = toNumber(people) * toNumber(hours) * toNumber(rate) * c.weeks;

  const fields = [
    { key: "people", label: c.inputs.people, value: people, set: setPeople, step: 1 },
    { key: "hours", label: c.inputs.hours, value: hours, set: setHours, step: 0.5 },
    { key: "rate", label: c.inputs.rate, value: rate, set: setRate, step: 1 },
  ];

  return (
    <div className="glass p-6 md:p-9">
      <div className="grid gap-5 sm:grid-cols-3">
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${id}-${f.key}`} className="mono mb-2 block text-[13px] tracking-[0.04em] text-sec">
              {f.label}
            </label>
            <input
              id={`${id}-${f.key}`}
              type="number"
              inputMode="decimal"
              min={0}
              step={f.step}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="num-input"
            />
          </div>
        ))}
      </div>
      <p className="mt-8 text-[20px] leading-[1.5] text-ink2 md:text-[24px]" aria-live="polite">
        {c.resultLead}{" "}
        <strong className="font-heading text-[34px] font-bold tracking-[-0.02em] text-ink md:text-[44px]">
          <span className="text-gradient">€{fmt.format(result)}</span>
        </strong>{" "}
        {c.resultTail}
      </p>
      <p className="mono mt-4 text-[13px] text-muted">{c.note}</p>
    </div>
  );
}
