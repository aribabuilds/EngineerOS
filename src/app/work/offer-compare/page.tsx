import type { Metadata } from "next";
import { meta, offerCompare as o } from "@/content/site";
import { siteConfig } from "@/site.config";
import LiveHero from "@/components/ui/LiveHero";
import MetricPanel from "@/components/ui/MetricPanel";
import Section from "@/components/ui/Section";
import Nebula from "@/components/ui/Nebula";
import Chips from "@/components/ui/Chips";
import AssetSlot from "@/components/ui/AssetSlot";
import { ClosingCta, SmallPrint, StatCard } from "@/components/cases/CaseBits";

export const metadata: Metadata = {
  title: meta.offerCompareTitle,
  description: meta.offerCompareDescription,
  alternates: { canonical: "/work/offer-compare" },
  openGraph: { title: meta.offerCompareTitle, description: meta.offerCompareDescription, url: "/work/offer-compare" },
};

const TONE: Record<string, string> = {
  blue: "var(--blue)",
  orange: "var(--orange)",
  pink: "var(--pink)",
  muted: "rgba(255,255,255,.28)",
};

export default function OfferComparePage() {
  const h = o.hero;
  const asset = siteConfig.assets.offerCompareVisual;
  return (
    <main id="main">
      <LiveHero
        rail={h.railLabel}
        boot={h.bootCommand}
        tagline={h.bootTagline}
        terminal={{ label: h.terminalLabel, lines: h.terminal, done: h.terminalDone }}
        h1={h.h1}
        nebula="pink"
        belowH1={<Chips items={h.facts} className="mt-8" />}
        right={h.metrics.map((m) => (
          <MetricPanel key={m.label} m={m} />
        ))}
      />

      <Section id="problem" rail={o.problem.railLabel} labelledBy="problem-h2">
        <div className="container-x">
          <h2 id="problem-h2" className="h2">
            {o.problem.h2}
          </h2>
          <p className="mt-6 max-w-[780px] text-[19px] text-sec">{o.problem.body}</p>
        </div>
      </Section>

      <Section id="what-it-does" rail={o.does.railLabel} labelledBy="does-h2">
        <Nebula color="pink" className="right-[-12%] top-[10%] h-[560px] w-[700px]" />
        <div className="container-x">
          <h2 id="does-h2" className="h2">
            {o.does.h2}
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {o.does.steps.map((step, i) => (
              <li key={step} className="glass flex gap-5 p-6">
                <span className="mono pt-0.5 text-[15px] font-semibold text-[var(--pink)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sec">{step}</span>
              </li>
            ))}
          </ol>
          <ul aria-label={o.does.legendLabel} className="mt-8 flex flex-wrap gap-2">
            {o.does.legend.map((l) => (
              <li
                key={l.label}
                className="chip"
                style={{ borderColor: TONE[l.tone], color: l.tone === "muted" ? "var(--muted)" : "var(--text-2)" }}
              >
                {l.label}
              </li>
            ))}
          </ul>
          <div className="glass g-stroke mt-12 p-7 md:p-8">
            <h3 className="h3">{o.trust.title}</h3>
            <p className="mt-3 max-w-[820px] text-[19px] text-sec">{o.trust.text}</p>
          </div>
        </div>
      </Section>

      <Section id="tested" rail={o.tested.railLabel} labelledBy="tested-h2">
        <Nebula color="purple" className="left-[-10%] top-[10%] h-[480px] w-[640px]" />
        <div className="container-x">
          <h2 id="tested-h2" className="h2">
            {o.tested.h2}
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {o.tested.stats.map((st) => (
              <StatCard key={st.value} value={st.value} text={st.text} />
            ))}
          </div>
          <AssetSlot
            kind="video"
            src={asset.src}
            poster={asset.poster}
            alt={asset.alt}
            name={o.tested.visualName}
            ratio="16 / 9"
            className="mt-10"
          />
        </div>
      </Section>

      <Section id="for-you" rail={o.applies.railLabel} labelledBy="applies-h2">
        <div className="container-x">
          <h2 id="applies-h2" className="h2">
            {o.applies.h2}
          </h2>
          <p className="mt-6 max-w-[780px] text-[19px] text-sec">{o.applies.body}</p>
          <SmallPrint>{o.applies.smallPrint}</SmallPrint>
        </div>
      </Section>

      <ClosingCta title={o.applies.closing} />
    </main>
  );
}
