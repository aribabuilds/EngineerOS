"use client";

import { useEffect, useState } from "react";

type Step = { title: string; note: string; kind: string };
type Flow = { steps: Step[]; summary: string; heading?: string };

function FlowRow({
  flow,
  bottleneckLabel,
  id,
  hidden,
  numbered,
}: {
  flow: Flow;
  bottleneckLabel: string;
  id: string;
  hidden?: boolean;
  /** Sentence-length steps: numbered, regular weight. */
  numbered?: boolean;
}) {
  return (
    <div id={id} hidden={hidden}>
      {flow.heading ? <h3 className="h3 mb-6">{flow.heading}</h3> : null}
      <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
        {flow.steps.map((s, i) => (
          <li key={s.title} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
            <div
              className={`step-box w-full flex-1 self-stretch p-4 ${
                s.kind === "bottleneck" ? "step-bottleneck" : s.kind === "auto" ? "step-auto" : ""
              }`}
            >
              {numbered ? (
                <>
                  <p className="mono text-[13px] font-semibold text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 text-[16px] leading-snug text-ink2">{s.title}</p>
                </>
              ) : (
                <p className="text-[17px] font-bold leading-snug text-ink">{s.title}</p>
              )}
              {s.note ? (
                <p
                  className={`mono mt-2 text-[12.5px] leading-relaxed ${
                    s.kind === "bottleneck" ? "text-[var(--orange-text)]" : "text-muted"
                  }`}
                >
                  {s.kind === "bottleneck" ? `${bottleneckLabel} ${s.note}` : s.note}
                </p>
              ) : null}
            </div>
            {i < flow.steps.length - 1 ? (
              <span aria-hidden="true" className="mono text-muted lg:px-0.5">
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      {flow.summary ? <p className="mt-6 text-sec">{flow.summary}</p> : null}
    </div>
  );
}

/**
 * As-is / To-be segmented toggle (default As-is). Without JS both flows are
 * shown stacked; once hydrated only the selected one is.
 */
export default function ProcessToggle({
  label,
  asIsLabel,
  toBeLabel,
  bottleneckLabel,
  asIs,
  toBe,
  numbered = false,
}: {
  numbered?: boolean;
  label: string;
  asIsLabel: string;
  toBeLabel: string;
  bottleneckLabel: string;
  asIs: Flow;
  toBe: Flow;
}) {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<"asis" | "tobe">("asis");
  useEffect(() => setMounted(true), []);

  const options = [
    { key: "asis" as const, label: asIsLabel },
    { key: "tobe" as const, label: toBeLabel },
  ];

  return (
    <div>
      {mounted ? (
        <div role="group" aria-label={label} className="glass glass-dark mono mb-8 inline-flex rounded-full p-1 text-[14px]">
          {options.map((o) => (
            <button
              key={o.key}
              type="button"
              aria-pressed={view === o.key}
              aria-controls={`flow-${o.key}`}
              onClick={() => setView(o.key)}
              className={`min-h-[44px] rounded-full px-5 transition-colors ${
                view === o.key ? "bg-white/[0.1] text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : (
        <p className="mono mb-4 text-[14px] text-muted">{asIsLabel}</p>
      )}
      <FlowRow id="flow-asis" flow={asIs} bottleneckLabel={bottleneckLabel} hidden={mounted && view !== "asis"} numbered={numbered} />
      {!mounted ? <p className="mono mb-4 mt-10 text-[14px] text-muted">{toBeLabel}</p> : null}
      <FlowRow id="flow-tobe" flow={toBe} bottleneckLabel={bottleneckLabel} hidden={mounted && view !== "tobe"} numbered={numbered} />
    </div>
  );
}
