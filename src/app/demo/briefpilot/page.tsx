import type { Metadata } from "next";
import { meta, demo as d } from "@/content/site";
import { siteConfig } from "@/site.config";
import Nebula from "@/components/ui/Nebula";
import GridFloor from "@/components/ui/GridFloor";
import Section from "@/components/ui/Section";
import AssetSlot from "@/components/ui/AssetSlot";
import VideoButton from "@/components/demo/VideoButton";
import { ClosingCta } from "@/components/cases/CaseBits";

export const metadata: Metadata = {
  title: meta.demoTitle,
  description: meta.demoDescription,
  alternates: { canonical: "/demo/briefpilot" },
  openGraph: { title: meta.demoTitle, description: meta.demoDescription, url: "/demo/briefpilot" },
};

// The recording's own ratio (720×1488), so nothing in it is cropped.
const VIDEO_RATIO = "720 / 1488";

/**
 * A product screenshot shown at (close to) its native pixel size on a white
 * card, so the small UI text stays crisp. Clicking opens the full image.
 */
function Shot({
  src,
  width,
  height,
  alt,
  caption,
  href,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  href: string;
}) {
  return (
    <figure>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-[14px] border border-white/15 bg-white shadow-[0_20px_60px_-20px_rgba(168,85,247,.45)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </a>
      <figcaption className="mono mt-3 text-[13px] text-muted">{caption}</figcaption>
    </figure>
  );
}

export default function BriefPilotDemoPage() {
  const h = d.hero;
  const p = d.proof;
  const video = siteConfig.assets.briefpilotVideo;
  const shot = siteConfig.assets.briefpilotResult;
  return (
    <main id="main">
      <section
        id="core"
        data-rail={h.railLabel}
        aria-labelledby="hero-h1"
        className="relative overflow-hidden pb-20 pt-14 text-center md:pb-28 md:pt-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Nebula color="purple" className="left-1/2 top-[-10%] h-[560px] w-[860px] -translate-x-1/2" />
          <GridFloor />
        </div>
        <div className="container-x relative">
          <p className="mono mb-6 flex flex-wrap justify-center gap-x-3 text-[14px]">
            <span className="font-bold text-[var(--blue-text)]">{h.bootCommand}</span>
            <span className="text-muted">{h.bootTagline}</span>
          </p>
          <h1 id="hero-h1" className="h1 mx-auto max-w-[860px]">
            {h.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-[19px] text-ink2">{h.sub}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <VideoButton
              label={h.video}
              closeLabel={h.videoClose}
              src={video.src}
              poster={video.poster}
              alt={video.alt}
              className="btn-primary g-stroke"
            />
            <a href="#proof" className="mono-link">
              <span>{h.proofLink}</span>
            </a>
          </div>
        </div>
      </section>

      <Section id="proof" rail={p.railLabel} labelledBy="proof-h2" className="!pt-8">
        <Nebula color="pink" className="right-[-12%] top-[10%] h-[560px] w-[700px] !opacity-[0.1]" />
        <div className="container-x">
          <h2 id="proof-h2" className="h2">
            {p.h2}
          </h2>
          <p className="mt-5 max-w-[680px] text-[19px] text-ink2">{p.intro}</p>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,660px)_minmax(0,1fr)] lg:gap-12">
            <div className="space-y-8">
              <Shot
                src={shot.panel.src}
                width={shot.panel.width}
                height={shot.panel.height}
                alt={shot.alt}
                caption={p.resultCaption}
                href={shot.full}
              />
              <Shot
                src={shot.scan.src}
                width={shot.scan.width}
                height={shot.scan.height}
                alt={shot.scanAlt}
                caption={p.scanCaption}
                href={shot.full}
              />
              <a href={shot.full} target="_blank" rel="noopener noreferrer" className="mono-link">
                <span>{p.openFull}</span>
              </a>
            </div>

            <ul className="glass glass-dark order-first divide-y divide-white/[0.08] px-6 md:px-8 lg:order-none lg:sticky lg:top-[calc(var(--statusbar-h)+24px)]">
              {p.items.map((item) => (
                <li key={item.label} className={`accent-${item.weak ? "orange" : "blue"} flex gap-4 py-5`}>
                  <span className="neon-dot mt-[10px]" aria-hidden="true" />
                  <p className="text-[18px] leading-[1.6] text-ink2">
                    <strong className="font-bold text-ink">{item.label}</strong> {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="trust" rail={d.trust.railLabel} labelledBy="trust-h2">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
          <AssetSlot
            kind="video"
            src={video.src}
            poster={video.poster}
            alt={video.alt}
            name={d.videoName}
            ratio={VIDEO_RATIO}
            className="mx-auto w-full max-w-[340px]"
          />
          <div>
            <h2 id="trust-h2" className="h2">
              {d.trust.title}
            </h2>
            <ul className="mt-8 space-y-4">
              {d.trust.items.map((item, i) => (
                <li
                  key={item}
                  className={`accent-${(["blue", "purple", "pink", "orange"] as const)[i % 4]} flex gap-4 text-[18px] text-ink2`}
                >
                  <span className="neon-dot mt-[9px]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-heading mt-10 text-[22px] font-bold tracking-[-0.02em] text-ink">{d.built}</p>
          </div>
        </div>
      </Section>

      <Section id="for-you" rail={d.business.railLabel} labelledBy="business-h2">
        <div className="container-x">
          <h2 id="business-h2" className="h2">
            {d.business.h2}
          </h2>
          <p className="mt-6 max-w-[780px] text-[19px] text-ink2">{d.business.body}</p>
        </div>
      </Section>

      <ClosingCta title={d.business.closing} />
    </main>
  );
}
