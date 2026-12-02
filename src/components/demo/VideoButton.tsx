"use client";

import { useRef } from "react";
import { shell } from "@/content/site";

/**
 * "Watch the 60-second video": opens a native <dialog> holding the video,
 * which only loads once opened and never autoplays. Disabled ("Coming
 * soon") while the config has no video.
 */
export default function VideoButton({
  label,
  closeLabel,
  src,
  poster,
  alt,
  className = "btn-ghost",
}: {
  label: string;
  closeLabel: string;
  src: string;
  poster: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!src) {
    return (
      <button type="button" aria-disabled="true" data-tip={shell.comingSoon} title={shell.comingSoon} className={`${className} is-disabled has-tip`}>
        ▶ {label}
      </button>
    );
  }

  const close = () => {
    videoRef.current?.pause();
    ref.current?.close();
  };

  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        ▶ {label}
      </button>
      <dialog ref={ref} className="video-dialog" aria-label={alt} onClose={() => videoRef.current?.pause()}>
        <div className="glass glass-dark p-2">
          <div className="flex justify-end">
            <button type="button" onClick={close} className="mono min-h-[44px] px-3 text-[13px] text-sec hover:text-ink">
              {closeLabel} ✕
            </button>
          </div>
          <video ref={videoRef} controls playsInline preload="none" poster={poster || undefined} className="w-full rounded-[12px]" style={{ aspectRatio: "720 / 1488" }}>
            <source src={src} type={src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
          </video>
        </div>
      </dialog>
    </>
  );
}
