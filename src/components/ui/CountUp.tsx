"use client";

import { useEffect, useRef, useState } from "react";

const NUM = /\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?/g;

function render(text: string, p: number) {
  return text.replace(NUM, (m) => {
    const grouped = m.includes(",");
    const decimals = m.includes(".") ? m.split(".")[1].length : 0;
    const target = Number(m.replace(/,/g, ""));
    const v = target * p;
    if (grouped) return Math.round(v).toLocaleString("en-US");
    return decimals ? v.toFixed(decimals) : String(Math.round(v));
  });
}

/**
 * Counts the numbers inside a string (e.g. "€5,500", "90%", "15-30") up
 * from zero when it scrolls into view. Text that is already on screen at
 * load, or with reduced motion, simply shows its final value.
 */
export default function CountUp({ value, durationMs = 1200 }: { value: string; durationMs?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !NUM.test(value)) return;
    NUM.lastIndex = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setText(render(value, 0));
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / durationMs);
        const eased = 1 - Math.pow(1 - p, 3);
        setText(p < 1 ? render(value, eased) : value);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
