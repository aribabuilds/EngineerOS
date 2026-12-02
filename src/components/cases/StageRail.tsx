/** Glass pill of anchor links to the case stages; sticky under the status bar on desktop. */
export default function StageRail({ label, stages }: { label: string; stages: { id: string; label: string }[] }) {
  return (
    <div className="relative z-20 lg:sticky lg:top-[calc(var(--statusbar-h)+12px)]">
      <div className="container-x">
        <nav aria-label={label} className="glass glass-dark mono mx-auto w-fit max-w-full overflow-x-auto rounded-full px-2 py-1.5 text-[13px]">
          <ul className="flex gap-1 whitespace-nowrap">
            {stages.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sec hover:bg-white/[0.06] hover:text-ink"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
