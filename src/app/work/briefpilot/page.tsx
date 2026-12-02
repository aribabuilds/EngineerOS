import type { Metadata } from "next";
import Link from "next/link";
import { briefpilot as b, meta, type Metric } from "@/content/site";
import { siteConfig } from "@/site.config";
import LiveHero from "@/components/ui/LiveHero";
import MetricPanel from "@/components/ui/MetricPanel";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Nebula from "@/components/ui/Nebula";
import AssetSlot from "@/components/ui/AssetSlot";
import ConfigLink from "@/components/ui/ConfigLink";
import PrimaryCta from "@/components/ui/PrimaryCta";
import PlanetGlyph from "@/components/home/PlanetGlyph";
import StageRail from "@/components/cases/StageRail";
import ProcessToggle from "@/components/cases/ProcessToggle";
import DecisionCard from "@/components/cases/DecisionCard";
import HotspotScreen, { type Hotspot } from "@/components/cases/HotspotScreen";
import { ClosingCta, SmallPrint } from "@/components/cases/CaseBits";
import hotspots from "../../../../public/work/briefpilot/hotspots.json";

export const metadata: Metadata = {
  title: meta.briefpilotTitle,
  description: meta.briefpilotDescription,
  alternates: { canonical: "/work/briefpilot" },
  openGraph: { title: meta.briefpilotTitle, description: meta.briefpilotDescription, url: "/work/briefpilot" },
};

/** Copy after a "Label:" is written lower case; shown under its own label it starts upper case. */
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function BriefPilotCasePage() {
  const h = b.hero;
  const cfg = siteConfig.briefpilot;
  const hasEval = Boolean(cfg.evalResult);

  // Evaluation numbers replace the middle two panels only once they exist.
  const metrics: Metric[] = hasEval
    ? [
        h.metrics[0],
        { label: h.evalLabels.correct, value: cfg.evalCorrect, unit: "", dot: "purple" },
        { label: h.evalLabels.madeUp, value: cfg.evalMadeUp, unit: "", dot: "pink" },
        h.metrics[3],
      ]
    : h.metrics;

  const outcome = [
    ...(hasEval ? [{ label: b.outcome.accuracy.label, text: `${cfg.evalResult}. ${b.outcome.accuracy.text}` }] : []),
    ...b.outcome.stats,
  ];

  const video = siteConfig.assets.briefpilotVideo;
  const shot = siteConfig.assets.briefpilotResult;
  const y = b.yourVersion;

  return (
    <main id="main">
      <LiveHero
        rail={h.railLabel}
        boot={h.bootCommand}
        tagline={h.bootTagline}
        terminal={{ label: h.terminalLabel, lines: h.terminal, done: h.terminalDone }}
        terminalLast
        h1={h.h1}
        nebula="purple"
        belowH1={
          <>
            <p className="mt-6 max-w-[580px] text-[19px] text-sec">{h.sub}</p>
            <div className="mt-8">
              <PrimaryCta />
            </div>
          </>
        }
        right={
          <>
            {metrics.map((m) => (
              <MetricPanel key={m.label} m={m} />
            ))}
            <div className="mt-2 flex flex-wrap gap-3">
              <ConfigLink href={cfg.sampleUrl}>{h.sample}</ConfigLink>
              <ConfigLink href={cfg.liveUrl}>{h.upload}</ConfigLink>
            </div>
          </>
        }
      />

      <StageRail label={b.stagesLabel} stages={b.stages} />

      {/* 01: a calm reading zone, paragraphs straight on the dark background. */}
      <Section id="discover" rail={b.discover.railLabel} labelledBy="discover-h2">
        <div className="container-x">
          <Eyebrow accent="blue">{b.discover.eyebrow}</Eyebrow>
          <h2 id="discover-h2" className="h2">
            {b.discover.h2}
          </h2>
          <p className="font-heading mt-6 max-w-[760px] text-[26px] font-bold leading-snug tracking-[-0.02em] text-ink md:text-[30px]">
            {b.discover.lead}
          </p>
          <div className="mt-6 max-w-[760px] space-y-5 text-[19px] leading-[1.6] text-ink2">
            {b.discover.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-8 max-w-[760px] border-l-2 border-[var(--blue)] pl-5 text-[19px] leading-[1.6] text-ink">
            {b.discover.recognise}
          </p>
        </div>
      </Section>

      <Section id="analyse" rail={b.analyse.railLabel} labelledBy="analyse-h2">
        <Nebula color="orange" className="left-[-12%] top-[25%] h-[420px] w-[620px] !opacity-[0.1]" />
        <div className="container-x">
          <Eyebrow accent="orange">{b.analyse.eyebrow}</Eyebrow>
          <h2 id="analyse-h2" className="h2 mb-10">
            {b.analyse.h2}
          </h2>
          <ProcessToggle
            label={b.analyse.toggleLabel}
            asIsLabel={b.analyse.beforeLabel}
            toBeLabel={b.analyse.afterLabel}
            bottleneckLabel=""
            asIs={b.analyse.before}
            toBe={b.analyse.after}
            numbered
          />
        </div>
      </Section>

      <Section id="specify" rail={b.specify.railLabel} labelledBy="specify-h2">
        <Nebula color="purple" className="right-[-10%] top-[5%] h-[560px] w-[700px]" />
        <div className="container-x">
          <Eyebrow accent="purple">{b.specify.eyebrow}</Eyebrow>
          <h2 id="specify-h2" className="h2 max-w-[820px]">
            {b.specify.h2}
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {b.specify.decisions.map((d) => (
              <DecisionCard
                key={d.title}
                compact
                title={d.title}
                featured={d.featured}
                note={d.note}
                rows={d.rows.map((r) => ({ ...r, value: cap(r.value) }))}
              />
            ))}
          </div>
        </div>
      </Section>

      <Section id="deliver" rail={b.deliver.railLabel} labelledBy="deliver-h2">
        <div className="container-x">
          <Eyebrow accent="pink">{b.deliver.eyebrow}</Eyebrow>
          <h2 id="deliver-h2" className="h2">
            {b.deliver.h2}
          </h2>

          <h3 className="h3 mb-8 mt-12">{b.deliver.resultTitle}</h3>
          <HotspotScreen
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            hotspots={hotspots as Hotspot[]}
            hint={b.deliver.hotspotHint}
            listLabel={b.deliver.hotspotsLabel}
            openFull={b.deliver.openFull}
          />

          <h3 className="h3 mb-8 mt-20">{b.deliver.stepsTitle}</h3>
          {/* Six steps joined by a thin constellation line. */}
          <ol className="relative max-w-[820px] space-y-6 pl-12">
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[13px] top-3 w-px"
              style={{
                background: "linear-gradient(to bottom, var(--pink), var(--purple), var(--blue))",
                boxShadow: "0 0 8px rgba(168,85,247,.6)",
              }}
            />
            {b.deliver.steps.map((s, i) => (
              <li key={s.lead} className="relative">
                <span
                  aria-hidden="true"
                  className="mono absolute -left-12 top-0 flex h-[27px] w-[27px] items-center justify-center rounded-full border border-white/20 bg-[var(--bg)] text-[12px] font-bold text-ink"
                >
                  {i + 1}
                </span>
                <p className="text-[18px] leading-[1.6] text-ink2">
                  <strong className="font-bold text-ink">{s.lead}</strong> {s.text}
                </p>
              </li>
            ))}
          </ol>

          <h3 className="h3 mb-8 mt-20">{b.deliver.videoTitle}</h3>
          <AssetSlot
            kind="video"
            src={video.src}
            poster={video.poster}
            alt={video.alt}
            name={b.deliver.videoName}
            ratio="720 / 1488"
            className="w-full max-w-[360px]"
          />
        </div>
      </Section>

      {/* 05: calm. Accuracy only appears once evaluation numbers exist. */}
      <Section id="outcome" rail={b.outcome.railLabel} labelledBy="outcome-h2">
        <div className="container-x">
          <Eyebrow accent="blue">{b.outcome.eyebrow}</Eyebrow>
          <h2 id="outcome-h2" className="h2">
            {b.outcome.h2}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {outcome.map((o) => (
              <div key={o.label} className="glass p-6">
                <h3 className="mono text-[13px] uppercase tracking-[0.1em] text-[var(--blue-text)]">{o.label}</h3>
                <p className="mt-3 text-[17px] leading-[1.55] text-ink2">{cap(o.text)}</p>
              </div>
            ))}
          </div>
          <p className="font-heading mt-10 text-[24px] font-bold tracking-[-0.02em] text-ink md:text-[28px]">{b.outcome.built}</p>
        </div>
      </Section>

      <Section id="your-version" rail={y.railLabel} labelledBy="your-h2">
        <Nebula color="purple" className="left-[-12%] top-[5%] h-[560px] w-[720px]" />
        <div className="container-x">
          <Eyebrow accent="purple">{y.eyebrow}</Eyebrow>
          <h2 id="your-h2" className="h2 max-w-[820px]">
            {y.h2}
          </h2>
          <p className="mt-5 max-w-[760px] text-[21px] text-ink2">{y.line}</p>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {y.worlds.map((w, i) => (
              <article key={w.title} className={`world-card glass accent-${w.accent} flex flex-col p-7`}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="h3">{w.title}</h3>
                  <div className="-mr-2 -mt-3 flex-none">
                    <PlanetGlyph accent={w.accent} id={`bp${i}`} />
                  </div>
                </div>
                <dl className="mt-4 divide-y divide-white/[0.08]">
                  {(
                    [
                      [y.rowLabels.pulled, w.pulled],
                      [y.rowLabels.flagged, w.flagged],
                      [y.rowLabels.task, w.task],
                      [y.rowLabels.saved, w.saved],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
                      <dt className="mono pt-[3px] text-[12.5px] uppercase tracking-[0.08em] text-muted">{label}</dt>
                      <dd className="text-[16px] leading-[1.55] text-ink2">{cap(value)}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <div className="glass g-stroke mt-12 max-w-[900px] p-7 md:p-9">
            <p className="mono text-[13px] uppercase tracking-[0.12em] text-[var(--purple-text)]">{y.example.label}</p>
            <h3 className="h3 mt-3">{y.example.title}</h3>
            <div className="mt-4 space-y-3 text-[18px] leading-[1.6] text-ink2">
              {y.example.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link href={y.example.link.href} className="mono-link mt-4">
              <span>{y.example.link.label}</span>
            </Link>
          </div>

          <div className="mx-auto mt-24 max-w-[860px] text-center">
            <p className="mono text-[13px] uppercase tracking-[0.12em] text-muted">{y.rulesTitle}</p>
            <p className="font-heading mt-5 text-[26px] font-bold leading-snug tracking-[-0.02em] text-ink md:text-[32px]">
              {y.rules}
            </p>
          </div>
        </div>
      </Section>

      <ClosingCta title={y.closing} />

      <div className="container-x pb-16">
        <SmallPrint>{b.smallPrint}</SmallPrint>
      </div>
    </main>
  );
}
