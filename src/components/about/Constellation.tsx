"use client";

import { useEffect, useRef, useState } from "react";

const POINTS = [
  { x: 40, y: 150 },
  { x: 190, y: 70 },
  { x: 350, y: 130 },
  { x: 500, y: 40 },
];

/**
 * developer → analyst → project manager → builder, drawn as the visitor
 * scrolls past. The last star glows in the gradient. With reduced motion it
 * is fully drawn from the start.
 */
export default function Constellation({ labels }: { labels: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top enters the bottom of the viewport, 1 by mid screen.
      const p = (vh - r.top) / (vh * 0.55);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const d = POINTS.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");
  let len = 0;
  for (let i = 1; i < POINTS.length; i++) len += Math.hypot(POINTS[i].x - POINTS[i - 1].x, POINTS[i].y - POINTS[i - 1].y);
  const reached = (i: number) => progress >= i / (POINTS.length - 1) - 0.02;

  return (
    <div ref={ref} className="w-full" aria-hidden="true">
      <svg viewBox="0 0 560 200" className="w-full overflow-visible">
        <defs>
          <linearGradient id="cs-grad" x1="0" x2="1">
            <stop offset="0" stopColor="#3B6BFF" />
            <stop offset="0.5" stopColor="#A855F7" />
            <stop offset="1" stopColor="#FF4FB0" />
          </linearGradient>
          <radialGradient id="cs-star">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.35" stopColor="#FF4FB0" />
            <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d={d}
          fill="none"
          stroke="url(#cs-grad)"
          strokeWidth="1.5"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - progress)}
          className="constellation-path"
        />
        {POINTS.map((p, i) => {
          const last = i === POINTS.length - 1;
          const on = reached(i);
          return (
            <g key={i} style={{ opacity: on ? 1 : 0.25, transition: "opacity .4s ease" }}>
              {last ? <circle cx={p.x} cy={p.y} r="22" fill="url(#cs-star)" opacity={on ? 0.9 : 0} /> : null}
              <circle cx={p.x} cy={p.y} r={last ? 5 : 3.5} fill="#fff" />
              <text
                x={p.x}
                y={p.y + (p.y < 100 ? -18 : 28)}
                textAnchor="middle"
                fill={last ? "#C084FC" : "#C4C4CC"}
                style={{ font: "13px var(--font-mono)", letterSpacing: "0.04em" }}
              >
                {labels[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
