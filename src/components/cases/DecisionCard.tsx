/**
 * Decision card: label/value rows (options considered, chosen, why,
 * trade-off). `featured` adds the gradient stroke. `compact` stacks each
 * label above its value, for cards in a two-column grid.
 */
export default function DecisionCard({
  rows,
  title,
  note,
  featured = false,
  compact = false,
  className = "",
}: {
  rows: { label: string; value: string; strong?: boolean }[];
  title?: string;
  note?: string;
  featured?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={`glass ${featured ? "g-stroke" : ""} ${compact ? "flex flex-col px-6 pb-6 pt-6" : "px-7"} ${className}`}>
      {title ? <h3 className="h3 mb-2">{title}</h3> : null}
      <dl className="divide-y divide-white/[0.08]">
        {rows.map((row) => (
          <div
            key={row.label}
            className={compact ? "grid gap-1.5 py-4" : "grid gap-2 py-5 md:grid-cols-[200px_1fr] md:gap-8"}
          >
            <dt className="mono pt-1 text-[13px] uppercase tracking-[0.08em] text-muted">{row.label}</dt>
            <dd
              className={
                row.strong
                  ? `font-heading font-bold tracking-[-0.02em] text-ink ${compact ? "text-[19px] leading-snug" : "text-[22px]"}`
                  : "text-sec"
              }
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {note ? <p className="mt-auto border-t border-white/[0.08] pt-4 text-[15px] leading-relaxed text-muted">{note}</p> : null}
    </div>
  );
}
