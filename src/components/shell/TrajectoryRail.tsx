"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Stop = { id: string; label: string };

/**
 * Desktop-only constellation rail (brief §1): one star per section that
 * carries `data-rail="LABEL"` and an id. The current section's star glows,
 * hovering shows its mono label, clicking scrolls there. Hidden below
 * 1024px by CSS.
 */
export default function TrajectoryRail() {
  const pathname = usePathname();
  const [stops, setStops] = useState<Stop[]>([]);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("main [data-rail][id]"));
    setStops(els.map((el) => ({ id: el.id, label: el.dataset.rail ?? el.id })));
    setCurrent(els[0]?.id ?? null);
    if (!els.length) return;

    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        // The topmost section that is at least partly in the reading band wins.
        const active = els.find((el) => (visible.get(el.id) ?? 0) > 0);
        if (active) setCurrent(active.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.01] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (stops.length < 2) return null;

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav className="rail" aria-label="Page sections">
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[14px] bottom-[14px] w-px -translate-x-1/2"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,79,176,.35), rgba(168,85,247,.35), rgba(59,107,255,.35), rgba(255,138,0,.3))",
        }}
      />
      <ul className="relative flex flex-col gap-3">
        {stops.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              className="rail-star"
              aria-current={current === s.id ? "true" : undefined}
              aria-label={s.label}
              onClick={() => go(s.id)}
            >
              <i />
              <span className="rail-label" aria-hidden="true">
                {s.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
