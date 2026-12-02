"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Star = { x: number; y: number; r: number; a: number; tw: number; phase: number };

/** Three depth layers: far stars are small, dim and move least on scroll. */
const LAYERS = [
  { count: 90, r: [0.4, 0.9], a: [0.25, 0.55], drift: 0.004, parallax: 0.03 },
  { count: 45, r: [0.7, 1.3], a: [0.4, 0.75], drift: 0.008, parallax: 0.07 },
  { count: 18, r: [1.1, 1.8], a: [0.6, 0.95], drift: 0.014, parallax: 0.13 },
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/**
 * Fixed full-viewport starfield behind every page (brief §1): slow drift,
 * a few twinkling stars, per-layer scroll parallax, and a 300ms "warp"
 * (stars stretch from the centre) on route changes. With reduced motion it
 * paints one still frame and never animates.
 */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const warpRef = useRef<() => void>(() => {});
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let layers: Star[][] = [];
    let raf = 0;
    let last = 0;
    let warpUntil = 0;

    const seed = () => {
      // Density scales with area so small screens stay sparse.
      const scale = Math.min(1.4, Math.max(0.45, (w * h) / (1440 * 900)));
      layers = LAYERS.map((l) =>
        Array.from({ length: Math.round(l.count * scale) }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: rand(l.r[0], l.r[1]),
          a: rand(l.a[0], l.a[1]),
          tw: Math.random() < 0.12 ? rand(0.6, 1.4) : 0,
          phase: Math.random() * Math.PI * 2,
        })),
      );
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const scrollY = reduced ? 0 : window.scrollY;
      const warp = Math.max(0, (warpUntil - t) / 300);
      const cx = w / 2;
      const cy = h / 2;
      LAYERS.forEach((l, li) => {
        const offset = scrollY * l.parallax;
        for (const s of layers[li]) {
          const y = (((s.y - offset) % h) + h) % h;
          let alpha = s.a;
          if (s.tw && !reduced) alpha *= 0.55 + 0.45 * Math.sin(t / 1000 * s.tw + s.phase);
          if (warp > 0) {
            // Stretch each star into a short streak pointing away from centre.
            const k = Math.sin(warp * Math.PI) * 0.09 * (li + 1);
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
            ctx.lineWidth = s.r;
            ctx.beginPath();
            ctx.moveTo(s.x, y);
            ctx.lineTo(s.x + (s.x - cx) * k, y + (y - cy) * k);
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(255,255,255,${alpha})`;
            ctx.beginPath();
            ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
    };

    const tick = (t: number) => {
      const dt = Math.min(64, t - (last || t));
      last = t;
      LAYERS.forEach((l, li) => {
        for (const s of layers[li]) {
          s.x += l.drift * dt * 0.06;
          if (s.x > w + 2) s.x = -2;
        }
      });
      draw(t);
      raf = requestAnimationFrame(tick);
    };

    resize();
    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(tick);
    }

    warpRef.current = () => {
      if (reduced) return;
      warpUntil = performance.now() + 300;
    };

    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };
    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    warpRef.current();
  }, [pathname]);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
