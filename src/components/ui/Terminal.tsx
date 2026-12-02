"use client";

import { useEffect, useRef, useState } from "react";
import type { TerminalLine } from "@/content/site";

const STEP_MS = 450;

/**
 * Glass terminal that "types itself": one line every 450ms, then the ready
 * line with a blinking block cursor. Without JS, or with reduced motion,
 * every line is visible at once (see .term-line rules in globals.css).
 */
export default function Terminal({
  label,
  lines,
  done,
}: {
  label: string;
  lines: TerminalLine[];
  done: string;
}) {
  const total = lines.length + 1;
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(total);
      return;
    }
    let timer: number | undefined;
    const start = () => {
      let n = 0;
      timer = window.setInterval(() => {
        n += 1;
        setShown(n);
        if (n >= total) window.clearInterval(timer);
      }, STEP_MS);
    };
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      start();
      return () => window.clearInterval(timer);
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        start();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [total]);

  const kindClass = { cmd: "term-cmd", ok: "term-ok", info: "term-info" } as const;
  const isDone = shown >= total;

  return (
    <div ref={ref} className="glass glass-dark terminal">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="block h-2.5 w-2.5 rounded-full bg-[var(--pink)]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[var(--orange)]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[var(--purple)]" />
        </span>
        <span className="text-[12px] text-muted">{label}</span>
      </div>
      <pre className="px-4 py-4 sm:px-5">
        <code>
          {lines.map((l, i) => (
            <span
              key={i}
              className={`term-line block ${kindClass[l.kind]}`}
              data-shown={shown > i ? "true" : "false"}
            >
              {l.text}
            </span>
          ))}
          <span className="term-line term-cmd block" data-shown={isDone ? "true" : "false"}>
            {done}
            <span className="cursor" aria-hidden="true" />
          </span>
        </code>
      </pre>
    </div>
  );
}
