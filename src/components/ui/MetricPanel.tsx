import type { Metric } from "@/content/site";
import CountUp from "@/components/ui/CountUp";

export default function MetricPanel({ m }: { m: Metric }) {
  return (
    <div className={`glass glass-dark glass-sm accent-${m.dot} px-4 py-3.5`}>
      <p className="mono flex items-center gap-2.5 text-[12px] tracking-[0.1em] text-muted">
        <span className="neon-dot" aria-hidden="true" />
        {m.label}
      </p>
      <p className="mt-1.5 flex items-baseline justify-between gap-3">
        <span className="font-heading text-[30px] font-bold leading-none tracking-[-0.02em] text-ink">
          <CountUp value={m.value} />
        </span>
        {m.unit ? <span className="mono text-right text-[11px] tracking-[0.08em] text-muted">{m.unit}</span> : null}
      </p>
    </div>
  );
}
