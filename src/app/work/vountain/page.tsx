import type { Metadata } from "next";
import { meta, vountain as v } from "@/content/site";
import { siteConfig } from "@/site.config";
import LiveHero from "@/components/ui/LiveHero";
import MetricPanel from "@/components/ui/MetricPanel";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Nebula from "@/components/ui/Nebula";
import Chips from "@/components/ui/Chips";
import QuoteCard from "@/components/ui/QuoteCard";
import PipelineLog from "@/components/cases/PipelineLog";
import StageRail from "@/components/cases/StageRail";
import ProcessToggle from "@/components/cases/ProcessToggle";
import ThresholdSlider from "@/components/cases/ThresholdSlider";
import Walkthrough from "@/components/cases/Walkthrough";
import { ClosingCta, SmallPrint, StatCard } from "@/components/cases/CaseBits";

export const metadata: Metadata = {
  title: meta.vountainTitle,
  description: meta.vountainDescription,
  alternates: { canonical: "/work/vountain" },
  openGraph: { title: meta.vountainTitle, description: meta.vountainDescription, url: "/work/vountain" },
};

export default function VountainPage() {
  const h = v.hero;
  const a = v.analyse;
  const s = v.specify;
  return (
    <main id="main">
      <LiveHero
        rail={h.railLabel}
        boot={h.bootCommand}
        tagline={h.bootTagline}
        terminal={{ label: h.terminalLabel, lines: h.terminal, done: h.terminalDone }}
        h1={h.h1}
        nebula="blue"
        belowH1={<p className="mt-6 max-w-[580px] text-[19px] text-sec">{h.sub}</p>}
        right={
          <>
            {h.metrics.map((m) => (
              <MetricPanel key={m.label} m={m} />
            ))}
            <PipelineLog title={h.logTitle} label={h.logLabel} lines={h.log} />
          </>
        }
      />

      <StageRail label={v.stagesLabel} stages={v.stages} />

      <Section id="discover" rail={v.discover.railLabel} labelledBy="discover-h2">
        <Nebula color="blue" className="right-[-10%] top-[10%] h-[480px] w-[640px]" />
        <div className="container-x">
          <Eyebrow accent="blue">{v.discover.eyebrow}</Eyebrow>
          <h2 id="discover-h2" className="h2">
            {v.discover.h2}
          </h2>
          <p className="mt-6 max-w-[760px] text-[19px] text-sec">{v.discover.body}</p>
          <p className="mt-6 max-w-[760px] text-sec">
            <strong className="text-ink">{v.discover.startedTitle}</strong> {v.discover.started}
          </p>
          <ul className="mt-10 grid max-w-[880px] gap-4 sm:grid-cols-2">
            {v.discover.stakeholders.map((st) => (
              <li key={st.who} className="glass p-6">
                <p className="font-heading text-[20px] font-bold tracking-[-0.02em] text-ink">{st.who}</p>
                <p className="mt-2 text-sec">{st.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="analyse" rail={a.railLabel} labelledBy="analyse-h2">
        <Nebula color="orange" className="left-[-10%] top-[20%] h-[420px] w-[620px] !opacity-[0.1]" />
        <div className="container-x">
          <Eyebrow accent="orange">{a.eyebrow}</Eyebrow>
          <h2 id="analyse-h2" className="h2 mb-10">
            {a.h2}
          </h2>
          <ProcessToggle
            label={a.toggleLabel}
            asIsLabel={a.asIsLabel}
            toBeLabel={a.toBeLabel}
            bottleneckLabel={a.bottleneckLabel}
            asIs={a.asIs}
            toBe={a.toBe}
          />
        </div>
      </Section>

      <Section id="specify" rail={s.railLabel} labelledBy="specify-h2">
        <Nebula color="purple" className="right-[-10%] top-[5%] h-[560px] w-[700px]" />
        <div className="container-x">
          <Eyebrow accent="purple">{s.eyebrow}</Eyebrow>
          <h2 id="specify-h2" className="h2">
            {s.h2}
          </h2>
          <dl className="glass g-stroke mt-10 divide-y divide-white/[0.08] px-7">
            {s.decision.map((row) => (
              <div key={row.label} className="grid gap-2 py-5 md:grid-cols-[200px_1fr] md:gap-8">
                <dt className="mono pt-1 text-[13px] uppercase tracking-[0.08em] text-muted">{row.label}</dt>
                <dd className={row.strong ? "font-heading text-[22px] font-bold tracking-[-0.02em] text-ink" : "text-sec"}>
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <ThresholdSlider />
            <div className="glass flex flex-col p-7">
              <h3 className="h3">{s.story.title}</h3>
              <blockquote className="mt-4 text-[19px] leading-relaxed text-ink2">
                <p>{s.story.text}</p>
              </blockquote>
              <h4 className="mono mt-7 text-[13px] uppercase tracking-[0.08em] text-muted">{s.story.criteriaTitle}</h4>
              <ul className="mt-3 space-y-2.5">
                {s.story.criteria.map((c) => (
                  <li key={c} className="glass glass-sm px-4 py-3 text-[16px] text-sec">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="deliver" rail={v.deliver.railLabel} labelledBy="deliver-h2">
        <div className="container-x">
          <Eyebrow accent="pink">{v.deliver.eyebrow}</Eyebrow>
          <h2 id="deliver-h2" className="h2">
            {v.deliver.h2}
          </h2>
          <Chips items={v.deliver.chips} className="mt-8" />
          <div className="mt-12">
            <Walkthrough
              src={siteConfig.assets.vountainVisual.src}
              poster={siteConfig.assets.vountainVisual.poster}
              alt={siteConfig.assets.vountainVisual.alt}
              kicker={v.deliver.walkthrough.kicker}
              note={v.deliver.walkthrough.note}
              play={v.deliver.walkthrough.play}
              stepsLabel={v.deliver.walkthrough.stepsLabel}
              steps={v.deliver.walkthrough.steps}
              ratio="390 / 844"
            />
          </div>
        </div>
      </Section>

      <Section id="outcome" rail={v.outcome.railLabel} labelledBy="outcome-h2">
        <Nebula color="blue" className="left-[10%] top-[10%] h-[480px] w-[700px]" />
        <div className="container-x">
          <Eyebrow accent="blue">{v.outcome.eyebrow}</Eyebrow>
          <h2 id="outcome-h2" className="h2">
            {v.outcome.h2}
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {v.outcome.stats.map((st) => (
              <StatCard key={st.value} value={st.value} text={st.text} />
            ))}
          </div>
          <p className="mt-8 max-w-[760px] text-[19px] text-sec">{v.outcome.line}</p>
          <QuoteCard
            className="mt-8 max-w-[860px]"
            quote={v.outcome.quote}
            name={v.outcome.quoteBy.name}
            role={v.outcome.quoteBy.role}
            href={siteConfig.testimonials.thomas}
          />
          <SmallPrint>{v.outcome.smallPrint}</SmallPrint>
        </div>
      </Section>

      <ClosingCta title={v.outcome.closing} />
    </main>
  );
}
