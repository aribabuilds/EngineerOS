import type { Metadata } from "next";
import { meta, demo as d } from "@/content/site";
import { siteConfig } from "@/site.config";
import Nebula from "@/components/ui/Nebula";
import GridFloor from "@/components/ui/GridFloor";
import Section from "@/components/ui/Section";
import ConfigLink from "@/components/ui/ConfigLink";
import AssetSlot from "@/components/ui/AssetSlot";
import VideoButton from "@/components/demo/VideoButton";
import { ClosingCta } from "@/components/cases/CaseBits";

export const metadata: Metadata = {
  title: meta.demoTitle,
  description: meta.demoDescription,
  alternates: { canonical: "/demo/briefpilot" },
  openGraph: { title: meta.demoTitle, description: meta.demoDescription, url: "/demo/briefpilot" },
};

export default function BriefPilotDemoPage() {
  const h = d.hero;
  const video = siteConfig.assets.briefpilotVideo;
  const evalResult = siteConfig.briefpilot.evalResult;
  return (
    <main id="main">
      <section id="core" data-rail={h.railLabel} aria-labelledby="hero-h1" className="relative overflow-hidden pb-20 pt-14 text-center md:pb-28 md:pt-20">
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
          <p className="mx-auto mt-6 max-w-[620px] text-[19px] text-sec">{h.sub}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ConfigLink href={siteConfig.briefpilot.sampleUrl} className="btn-primary g-stroke">
              {h.sample}
            </ConfigLink>
            <ConfigLink href={siteConfig.briefpilot.liveUrl}>{h.upload}</ConfigLink>
            <VideoButton label={h.video} closeLabel={h.videoClose} src={video.src} poster={video.poster} alt={video.alt} />
          </div>
        </div>
      </section>

      <Section id="trust" rail={d.trust.railLabel} labelledBy="trust-h2" className="!pt-8">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          <AssetSlot
            kind="video"
            src={video.src}
            poster={video.poster}
            alt={video.alt}
            name={d.videoName}
            ratio="9 / 19.5"
            className="mx-auto w-full max-w-[360px]"
          />
          <div>
            <h2 id="trust-h2" className="h2">
              {d.trust.title}
            </h2>
            <ul className="mt-8 space-y-4">
              {d.trust.items.map((item, i) => (
                <li key={item} className={`accent-${(["blue", "purple", "pink", "orange"] as const)[i % 4]} flex gap-4 text-sec`}>
                  <span className="neon-dot mt-[9px]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="glass mt-10 p-6">
              <p className="mono text-[13px] uppercase tracking-[0.1em] text-muted">{d.trust.testedTitle}</p>
              <p className={`mt-2 ${evalResult ? "font-heading text-[26px] font-bold text-ink" : "mono text-[15px] text-muted"}`}>
                {evalResult || d.trust.testedPlaceholder}
              </p>
            </div>
            <p className="font-heading mt-8 text-[22px] font-bold tracking-[-0.02em] text-ink">{d.built}</p>
          </div>
        </div>
      </Section>

      <Section id="for-you" rail={d.business.railLabel} labelledBy="business-h2">
        <div className="container-x">
          <h2 id="business-h2" className="h2">
            {d.business.h2}
          </h2>
          <p className="mt-6 max-w-[780px] text-[19px] text-sec">{d.business.body}</p>
        </div>
      </Section>

      <ClosingCta title={d.business.closing} />
    </main>
  );
}
