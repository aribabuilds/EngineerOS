"use client";

import { useState } from "react";
import { assetSlot } from "@/content/site";

type Props = {
  kind: "image" | "video";
  src: string;
  alt: string;
  /** Second placeholder line naming the item, e.g. "vountain onboarding flow". */
  name: string;
  poster?: string;
  /** CSS aspect-ratio, e.g. "16 / 9" or "9 / 19.5". */
  ratio: string;
  className?: string;
};

const videoType = (src: string) => (src.endsWith(".webm") ? "video/webm" : "video/mp4");

/**
 * Reusable visual slot (brief §8). With an empty `src` it renders a
 * finished-looking placeholder at the right aspect ratio (no layout shift):
 * dashed inner frame, a faint twinkling starfield and a mono label. With a
 * `src` it renders the lazy image, or a video that loads only on click and
 * never autoplays.
 */
export default function AssetSlot({ kind, src, alt, name, poster, ratio, className = "" }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`glass overflow-hidden p-2 ${className}`}>
      <div className="relative overflow-hidden rounded-[12px]" style={{ aspectRatio: ratio }}>
        {!src ? (
          <div className="absolute inset-2 flex items-center justify-center rounded-[10px] border border-dashed border-white/20">
            <div className="slot-stars" aria-hidden="true" />
            <p className="mono relative px-4 text-center text-[13px] leading-relaxed text-muted">
              {assetSlot.loading}
              <br />
              <span className="text-sec">{name}</span>
            </p>
          </div>
        ) : kind === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        ) : playing ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            controls
            autoPlay
            playsInline
            poster={poster || undefined}
            aria-label={alt}
          >
            <source src={src} type={videoType(src)} />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-center justify-center"
            aria-label={`Play video: ${alt}`}
          >
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="slot-stars" aria-hidden="true" />
            )}
            <span className="btn-primary g-stroke relative" aria-hidden="true">
              ▶
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
