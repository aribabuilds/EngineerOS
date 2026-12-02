"use client";

import { useEffect, useRef, useState } from "react";

export type Hotspot = { id: number; x: number; y: number; label: string; text: string };

/**
 * An annotated screenshot. Numbered dots sit at percentage positions (from
 * hotspots.json). Hover, focus or tap a dot to see its note; Escape or a tap
 * elsewhere closes it. The numbered list beside it carries the same content,
 * so nothing depends on hovering; hovering or focusing a list item lights
 * up its dot.
 */
export default function HotspotScreen({
  src,
  width,
  height,
  alt,
  hotspots,
  hint,
  listLabel,
  openFull,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  hotspots: Hotspot[];
  hint: string;
  listLabel: string;
  openFull: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const shown = pinned ?? active;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(null);
        setActive(null);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (frameRef.current && !frameRef.current.contains(e.target as Node)) setPinned(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,660px)_minmax(0,1fr)] lg:gap-12">
      <figure>
        <div ref={frameRef} className="glass p-2">
          <div className="relative overflow-visible rounded-[12px] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-[12px]"
            />
            {hotspots.map((h) => {
              const on = shown === h.id;
              return (
                <div key={h.id} className="contents">
                <div className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                  <button
                    type="button"
                    aria-label={`${h.id}. ${h.label}`}
                    aria-expanded={on}
                    aria-describedby={on ? `hotspot-tip-${h.id}` : undefined}
                    onMouseEnter={() => setActive(h.id)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(h.id)}
                    onBlur={() => setActive(null)}
                    onClick={() => setPinned(pinned === h.id ? null : h.id)}
                    className="accent-pink absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  >
                    <span
                      className={`mono flex h-[19px] w-[19px] items-center justify-center rounded-full text-[10px] font-bold text-white transition-transform duration-200 sm:h-[24px] sm:w-[24px] sm:text-[12px] ${
                        on ? "scale-125" : ""
                      }`}
                      style={{
                        background: "var(--pink)",
                        boxShadow: on
                          ? "0 0 0 4px rgba(255,79,176,.3), 0 0 14px var(--pink)"
                          : "0 0 0 3px rgba(255,255,255,.9), 0 0 10px rgba(255,79,176,.8)",
                      }}
                    >
                      {h.id}
                    </span>
                  </button>
                </div>
                {on ? (
                  // Positioned on the frame (not the dot) and clamped, so it
                  // never runs off the screenshot on narrow screens.
                  <div
                    id={`hotspot-tip-${h.id}`}
                    role="tooltip"
                    className="glass glass-dark !absolute z-10 w-[260px] max-w-[calc(100%-16px)] px-4 py-3 text-left"
                    style={{
                      background: "rgba(10,10,12,.92)",
                      left: `clamp(8px, calc(${h.x}% - 130px), calc(100% - min(260px, 100% - 16px) - 8px))`,
                      ...(h.y > 75 ? { bottom: `calc(${100 - h.y}% + 20px)` } : { top: `calc(${h.y}% + 20px)` }),
                    }}
                  >
                    <p className="font-heading text-[15px] font-bold text-ink">{h.label}</p>
                    <p className="mt-1 text-[15px] leading-snug text-ink2">{h.text}</p>
                  </div>
                ) : null}
                </div>
              );
            })}
          </div>
        </div>
        <figcaption className="mono mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[13px] text-muted">
          <span>{hint}</span>
          <a href={src} target="_blank" rel="noopener noreferrer" className="text-tick hover:text-ink">
            {openFull}
          </a>
        </figcaption>
      </figure>

      <ol aria-label={listLabel} className="space-y-2 lg:sticky lg:top-[calc(var(--statusbar-h)+80px)]">
        {hotspots.map((h) => {
          const on = shown === h.id;
          return (
            <li key={h.id}>
              <button
                type="button"
                onMouseEnter={() => setActive(h.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(h.id)}
                onBlur={() => setActive(null)}
                onClick={() => setPinned(pinned === h.id ? null : h.id)}
                aria-pressed={pinned === h.id}
                className={`glass glass-sm flex w-full gap-4 px-4 py-3 text-left transition-colors duration-200 ${
                  on ? "!border-[rgba(255,79,176,.6)] bg-white/[0.07]" : ""
                }`}
              >
                <span className="mono pt-[2px] text-[13px] font-bold text-[var(--pink)]">{String(h.id).padStart(2, "0")}</span>
                <span className="text-[16px] leading-snug text-sec">
                  <strong className="font-bold text-ink">{h.label}.</strong> {h.text}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
