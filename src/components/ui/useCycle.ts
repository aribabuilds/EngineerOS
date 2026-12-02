"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counter that advances every `ms` while the element is on screen and the
 * tab is visible. Never runs with reduced motion.
 */
export function useCycle<T extends HTMLElement>(ms: number) {
  const ref = useRef<T>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    let onScreen = false;
    const sync = () => {
      window.clearInterval(timer);
      if (onScreen && !document.hidden) timer = window.setInterval(() => setN((v) => v + 1), ms);
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.clearInterval(timer);
    };
  }, [ms]);

  return { ref, n };
}
