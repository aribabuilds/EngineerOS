"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// What fades up as it scrolls into view. The hero has its own entrance.
const TARGETS = [
  "main section:not(#core) .eyebrow",
  "main section:not(#core) h2",
  "main section:not(#core) .h3",
  "main section:not(#core) .glass",
  "main section:not(#core) .chip",
  "main section:not(#core) .btn-primary",
].join(",");

/**
 * Scroll reveals: headings, cards and chips below the fold fade and rise
 * into place as they enter the screen, siblings slightly staggered.
 * Elements already on screen when the page loads are left as they are (no
 * flicker). Nothing is hidden without JavaScript or with reduced motion.
 */
export default function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const vh = window.innerHeight;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => {
      // Skip nested matches inside an element that is already revealed as a whole.
      if (el.parentElement?.closest(".reveal")) return false;
      if (el.getBoundingClientRect().top < vh * 0.95) return false;
      return true;
    });

    const order = new Map<Element, number>();
    for (const el of els) {
      const parent = el.parentElement;
      const i = parent ? (order.get(parent) ?? 0) : 0;
      if (parent) order.set(parent, i + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`);
      el.classList.add("reveal");
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
          // Drop the helper classes once the transition is done, so hover
          // and sticky behaviour are exactly as before.
          window.setTimeout(() => {
            e.target.classList.remove("reveal", "is-in");
            (e.target as HTMLElement).style.removeProperty("--reveal-delay");
          }, 1400);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
