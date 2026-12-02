"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The neon ribbon at the hero's core. The static SVG is always rendered
 * (mobile, reduced motion, no JS). On desktop with motion allowed, three.js
 * is imported after first paint and the live ribbon fades in over it.
 */
export default function Ribbon({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduced) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      import("./ribbonScene").then(({ mountRibbon }) => {
        if (cancelled || !canvasRef.current) return;
        try {
          cleanup = mountRibbon(canvasRef.current, () => setLive(true));
        } catch {
          // No WebGL: the static SVG stays.
        }
      });
    };
    // After first paint and once the main thread is idle.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const handle = idle ? idle(start) : window.setTimeout(start, 400);
    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(handle);
      cleanup?.();
    };
  }, []);

  return (
    <div className={`ribbon-wrap ${className}`} data-live={live ? "true" : "false"} aria-hidden="true">
      <RibbonSvg className="ribbon-svg absolute inset-0 h-full w-full" />
      <canvas ref={canvasRef} className="ribbon-canvas h-full w-full" data-ready={live ? "true" : "false"} />
    </div>
  );
}

/** Static version of the same ribbon: a twisted neon loop with a soft glow. */
export function RibbonSvg({ className = "" }: { className?: string }) {
  const loop =
    "M200,200 C250,120 360,96 372,176 C384,262 270,282 200,200 C130,118 22,140 30,222 C38,300 150,280 200,200 Z";
  return (
    <svg viewBox="0 0 400 400" className={className} focusable="false">
      <defs>
        <linearGradient id="rb-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF4FB0" />
          <stop offset="0.35" stopColor="#A855F7" />
          <stop offset="0.65" stopColor="#3B6BFF" />
          <stop offset="1" stopColor="#FF8A00" />
        </linearGradient>
        <linearGradient id="rb-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="rb-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <g transform="rotate(-18 200 200)">
        <path d={loop} fill="none" stroke="url(#rb-grad)" strokeWidth="30" opacity="0.55" filter="url(#rb-glow)" />
        <path d={loop} fill="none" stroke="url(#rb-grad)" strokeWidth="22" strokeLinejoin="round" />
        <path d={loop} fill="none" stroke="url(#rb-shine)" strokeWidth="3" opacity="0.8" transform="translate(0 -6)" />
      </g>
    </svg>
  );
}
