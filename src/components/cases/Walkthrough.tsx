"use client";

import { useRef, useState } from "react";
import type { Accent } from "@/content/site";

type Step = {
  start: number;
  title: string;
  body: string[];
  strong?: string;
  legend?: { label: string; tone: Accent }[];
  checks?: string[];
  rule?: { lead: string; text: string; tone: Accent }[];
};

/** Renders a paragraph with one phrase in bold. */
function withStrong(text: string, strong?: string) {
  if (!strong || !text.includes(strong)) return text;
  const [a, b] = text.split(strong);
  return (
    <>
      {a}
      <strong className="font-bold text-ink">{strong}</strong>
      {b}
    </>
  );
}

/**
 * A portrait product video next to its story as a numbered list. The video
 * loads only when played and never autoplays. While it plays, the step on
 * screen is highlighted; clicking a step plays the video from there. The
 * list carries the whole story on its own, so nothing depends on the video.
 */
export default function Walkthrough({
  src,
  poster,
  alt,
  kicker,
  note,
  play,
  stepsLabel,
  steps,
  ratio,
}: {
  src: string;
  poster: string;
  alt: string;
  kicker: string;
  note: string;
  play: string;
  stepsLabel: string;
  steps: Step[];
  /** CSS aspect-ratio of the recording, e.g. "390 / 844". */
  ratio: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const pendingSeek = useRef<number | null>(null);

  const stepAt = (t: number) => {
    let idx = 0;
    steps.forEach((s, i) => {
      if (t >= s.start) idx = i;
    });
    return idx;
  };

  const playFrom = (i: number) => {
    const t = steps[i].start;
    setActive(i);
    const v = videoRef.current;
    if (v) {
      v.currentTime = t;
      void v.play();
    } else {
      pendingSeek.current = t;
      setMounted(true);
    }
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
      <figure className="mx-auto w-full max-w-[380px]">
        <div className="glass overflow-hidden p-2">
          <div className="relative overflow-hidden rounded-[12px] bg-[#F5F7FA]" style={{ aspectRatio: ratio }}>
            {mounted ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                controls
                autoPlay
                playsInline
                poster={poster}
                aria-label={alt}
                onLoadedMetadata={(e) => {
                  if (pendingSeek.current !== null) {
                    e.currentTarget.currentTime = pendingSeek.current;
                    pendingSeek.current = null;
                  }
                }}
                onTimeUpdate={(e) => setActive(stepAt(e.currentTarget.currentTime))}
                onEnded={() => setActive(null)}
              >
                <source src={src} type="video/mp4" />
              </video>
            ) : (
              <button
                type="button"
                onClick={() => playFrom(0)}
                className="group absolute inset-0 flex h-full w-full items-center justify-center"
                aria-label={`${play}: ${alt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                <span className="btn-primary g-stroke relative" aria-hidden="true">
                  ▶ {play}
                </span>
              </button>
            )}
          </div>
        </div>
        <figcaption className="mono mt-3 text-[13px] text-muted">{note}</figcaption>
      </figure>

      <div>
        <p className="mono text-[13px] uppercase tracking-[0.12em] text-[var(--blue-text)]">{kicker}</p>
        <ol aria-label={stepsLabel} className="mt-5 space-y-3">
          {steps.map((s, i) => {
            const on = active === i;
            return (
              <li
                key={s.title}
                className={`glass glass-sm px-5 py-4 transition-colors duration-300 ${
                  on ? "!border-[rgba(147,180,255,.55)] bg-white/[0.07]" : ""
                }`}
                aria-current={on ? "step" : undefined}
              >
                <button
                  type="button"
                  onClick={() => playFrom(i)}
                  className="flex w-full items-baseline gap-4 text-left"
                  aria-label={`${play} from step ${i + 1}: ${s.title}`}
                >
                  <span className={`mono text-[14px] font-semibold ${on ? "text-ink" : "text-[var(--blue-text)]"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-[19px] font-bold tracking-[-0.01em] text-ink">{s.title}</span>
                </button>
                <div className="mt-2 space-y-2 pl-[38px] text-[17px] leading-[1.55] text-sec">
                  {s.legend ? (
                    <ul className="space-y-1.5">
                      {s.legend.map((l) => (
                        <li key={l.label} className={`accent-${l.tone} flex items-center gap-3`}>
                          <span className="neon-dot" aria-hidden="true" />
                          {l.label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {s.checks ? (
                    <ol className="space-y-1.5">
                      {s.checks.map((c, k) => (
                        <li key={c} className="flex gap-3">
                          <span className="mono pt-[2px] text-[13px] text-tick">{k + 1}</span>
                          {c}
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  {s.rule ? (
                    <div className="glass glass-dark glass-sm space-y-1.5 px-4 py-3 text-[16px]">
                      {s.rule.map((r) => (
                        <p key={r.lead} className={`accent-${r.tone}`}>
                          <strong className="font-bold text-accent">{r.lead}</strong> {r.text}
                        </p>
                      ))}
                    </div>
                  ) : null}
                  {s.body.map((b) => (
                    <p key={b}>{withStrong(b, s.strong)}</p>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
