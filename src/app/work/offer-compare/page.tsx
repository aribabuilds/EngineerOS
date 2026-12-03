import type { Metadata } from "next";
import { meta, offerCompare as o } from "@/content/site";
import { siteConfig } from "@/site.config";
import Section from "@/components/ui/Section";
import Nebula from "@/components/ui/Nebula";
import GridFloor from "@/components/ui/GridFloor";
import Chips from "@/components/ui/Chips";
import AssetSlot from "@/components/ui/AssetSlot";
import Screenshot from "@/components/ui/Screenshot";
import PrimaryCta from "@/components/ui/PrimaryCta";

export const metadata: Metadata = {
  title: meta.offerCompareTitle,
  description: meta.offerCompareDescription,
  alternates: { canonical: "/work/offer-compare" },
  openGraph: { title: meta.offerCompareTitle, description: meta.offerCompareDescription, url: "/work/offer-compare" },
};

const KIND_TONE = { auto: "blue", draft: "purple", human: "pink" } as const;

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="h2 max-w-[820px]">
      {children}
    </h2>
  );
}

/** Bold lead label followed by body text, used for the labelled paragraphs. */
function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <p className="text-[19px] leading-[1.6] text-ink2">
      <strong className="font-bold text-ink">{label}</strong> {children}
    </p>
  );
}

export default function OfferComparePage() {
  const h = o.hero;
  const video = siteConfig.assets.offerCompareVisual;
  const stills = siteConfig.assets.offerCompareStills;

  return (
    <main id="main">
      {/* Overview: title, summary, tags, then the walkthrough video. */}
      <section id="core" data-rail={h.railLabel} aria-labelledby="hero-h1" className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Nebula color="pink" className="left-[-10%] top-[-10%] h-[620px] w-[760px]" />
          <Nebula color="blue" className="right-[-15%] top-[30%] h-[520px] w-[700px] !opacity-[0.12]" />
          <GridFloor />
        </div>
        <div className="hero-in container-x relative">
          <p className="mono mb-6 flex flex-wrap gap-x-3 text-[14px]">
            <span className="font-bold text-[var(--blue-text)]">{h.bootCommand}</span>
            <span className="text-muted">{h.bootTagline}</span>
          </p>
          <h1 id="hero-h1" className="h1">
            {h.title}
          </h1>
          <p className="mt-6 max-w-[760px] text-[21px] leading-[1.5] text-ink2 md:text-[24px]">
            <span className="font-heading font-bold tracking-[-0.01em] text-ink">{h.summary.lead}</span>{" "}
            {h.summary.rest}
          </p>
          <Chips items={h.tags} className="mt-7" />
          <AssetSlot
            kind="video"
            src={video.src}
            poster={video.poster}
            alt={video.alt}
            name={h.videoName}
            ratio="16 / 9"
            className="mt-12"
          />
        </div>
      </section>

      <Section id="problem" rail={o.problem.railLabel} labelledBy="problem-h2">
        <div className="container-x">
          <H2 id="problem-h2">{o.problem.h2}</H2>
          <div className="mt-6 max-w-[760px] space-y-5 text-[19px] leading-[1.6] text-ink2">
            {o.problem.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="input" rail={o.input.railLabel} labelledBy="input-h2">
        <Nebula color="purple" className="right-[-10%] top-[10%] h-[520px] w-[680px]" />
        <div className="container-x">
          <H2 id="input-h2">{o.input.h2}</H2>
          <p className="mt-6 max-w-[760px] text-[19px] text-ink2">{o.input.intro}</p>
          <div className="glass glass-dark mt-10 overflow-hidden">
            <table className="rtable">
              <thead>
                <tr>
                  {o.input.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {o.input.rows.map(([offer, format, hard]) => (
                  <tr key={offer}>
                    <td data-label={o.input.columns[0]} className="font-bold !text-ink md:w-[180px]">
                      {offer}
                    </td>
                    <td data-label={o.input.columns[1]} className="md:w-[240px]">
                      {format}
                    </td>
                    <td data-label={o.input.columns[2]}>{hard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8">
            <Screenshot
              src={stills.threeOffers.src}
              width={stills.threeOffers.width}
              height={stills.threeOffers.height}
              alt={o.input.imageAlt}
              href={stills.threeOffers.src}
            />
          </div>
        </div>
      </Section>

      <Section id="automation" rail={o.automation.railLabel} labelledBy="automation-h2">
        <div className="container-x">
          <H2 id="automation-h2">{o.automation.h2}</H2>
          <div className="glass glass-dark mt-10 overflow-hidden">
            <table className="rtable">
              <thead>
                <tr>
                  {o.automation.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {o.automation.rows.map((r) => (
                  <tr key={r.step}>
                    <td data-label={o.automation.columns[0]} className="font-bold !text-ink md:w-[30%]">
                      {r.step}
                    </td>
                    <td data-label={o.automation.columns[1]} className="!text-sec md:w-[24%]">
                      {r.before}
                    </td>
                    <td data-label={o.automation.columns[2]} className={`accent-${KIND_TONE[r.kind]}`}>
                      <strong className="text-accent">{r.lead}</strong> {r.rest}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section id="how-it-works" rail={o.how.railLabel} labelledBy="how-h2">
        <Nebula color="blue" className="left-[-10%] top-[10%] h-[560px] w-[700px]" />
        <div className="container-x">
          <H2 id="how-h2">{o.how.h2}</H2>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_580px] lg:gap-12">
            <ol className="space-y-4">
              {o.how.steps.map((s, i) => (
                <li key={s.title} className="glass flex gap-5 p-6">
                  <span className="mono pt-1 text-[15px] font-semibold text-[var(--blue-text)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Labelled label={s.title}>{s.text}</Labelled>
                </li>
              ))}
            </ol>
            <div className="lg:sticky lg:top-[calc(var(--statusbar-h)+24px)]">
              <Screenshot
                src={stills.popover.src}
                width={stills.popover.width}
                height={stills.popover.height}
                alt={o.how.closeupAlt}
                href={stills.tableFull}
              />
              <a href={stills.tableFull} target="_blank" rel="noopener noreferrer" className="mono-link mt-3">
                <span>{o.how.openFull}</span>
              </a>
            </div>
          </div>
          <div className="mt-12">
            <Screenshot src={stills.tableFull} width={2000} height={1125} alt={o.how.screenshotAlt} href={stills.tableFull} />
          </div>
        </div>
      </Section>

      <Section id="caught" rail={o.caught.railLabel} labelledBy="caught-h2">
        <div className="container-x">
          <H2 id="caught-h2">{o.caught.h2}</H2>
          <ul className="glass glass-dark mt-10 max-w-[900px] divide-y divide-white/[0.08] px-6 md:px-8">
            {o.caught.items.map((c) => (
              <li key={c.text} className={`accent-${c.tone} flex gap-4 py-5`}>
                <span className="neon-dot mt-[10px]" aria-hidden="true" />
                <Labelled label={c.where}>{c.text}</Labelled>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="tested" rail={o.tested.railLabel} labelledBy="tested-h2">
        <Nebula color="purple" className="right-[-10%] top-[10%] h-[520px] w-[680px]" />
        <div className="container-x">
          <H2 id="tested-h2">{o.tested.h2}</H2>
          <p className="mt-6 max-w-[760px] text-[19px] text-ink2">{o.tested.intro}</p>
          <div className="glass g-stroke mt-10 max-w-[900px] overflow-hidden">
            <table className="rtable">
              <thead>
                <tr>
                  {o.tested.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {o.tested.rows.map(([what, result]) => (
                  <tr key={what}>
                    <td data-label={o.tested.columns[0]}>{what}</td>
                    <td
                      data-label={o.tested.columns[1]}
                      className="font-heading text-[22px] font-bold tracking-[-0.01em] !text-ink md:w-[220px] md:text-right"
                    >
                      {result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 max-w-[820px] space-y-6">
            <Labelled label={o.tested.plantedLabel}>{o.tested.planted}</Labelled>
            <Labelled label={o.tested.limitsLabel}>{o.tested.limits}</Labelled>
          </div>
          <p className="font-heading mt-10 text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[32px]">
            {o.tested.shortLabel} <span className="text-gradient">{o.tested.short}</span>
          </p>
        </div>
      </Section>

      <Section id="time-saved" rail={o.time.railLabel} labelledBy="time-h2">
        <div className="container-x">
          <H2 id="time-h2">{o.time.h2}</H2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="glass accent-blue p-7">
              <Labelled label={o.time.measuredLabel}>{o.time.measured}</Labelled>
            </div>
            <div className="glass p-7">
              <Labelled label={o.time.notMeasuredLabel}>{o.time.notMeasured}</Labelled>
            </div>
          </div>
          <div className="mt-8 max-w-[820px]">
            <Labelled label={o.time.noLongerLabel}>{o.time.noLonger}</Labelled>
          </div>
          <h3 className="h3 mt-12">{o.time.howLabel}</h3>
          <ol className="mt-5 max-w-[820px] space-y-3">
            {o.time.how.map((t, i) => (
              <li key={t} className="glass glass-sm flex gap-4 px-5 py-4">
                <span className="mono pt-0.5 text-[15px] font-semibold text-[var(--purple-text)]">{i + 1}</span>
                <span className="text-[18px] text-ink2">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="data" rail={o.data.railLabel} labelledBy="data-h2">
        <div className="container-x">
          <H2 id="data-h2">{o.data.h2}</H2>
          <ul className="mt-8 max-w-[820px] space-y-4">
            {o.data.items.map((t) => (
              <li key={t} className="accent-blue flex gap-4 text-[18px] text-ink2">
                <span className="neon-dot mt-[10px]" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="built-with" rail={o.built.railLabel} labelledBy="built-h2">
        <div className="container-x">
          <H2 id="built-h2">{o.built.h2}</H2>
          <p className="mt-6 max-w-[820px] text-[19px] text-ink2">{o.built.text}</p>
          <Chips items={o.built.tools} className="mt-6" />
        </div>
      </Section>

      <Section id="whats-next" rail={o.next.railLabel} labelledBy="next-h2">
        <div className="container-x">
          <H2 id="next-h2">{o.next.h2}</H2>
          <ul className="mt-8 max-w-[820px] space-y-4">
            {o.next.items.map((t) => (
              <li key={t} className="accent-purple flex gap-4 text-[18px] text-ink2">
                <span className="neon-dot mt-[10px]" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section id="next" data-rail="NEXT" aria-labelledby="cta-h2" className="section text-center">
        <div className="container-x">
          <h2 id="cta-h2" className="h2 mx-auto max-w-[760px]">
            {o.cta.h2}
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[19px] text-ink2">{o.cta.text}</p>
          <div className="mt-10">
            <PrimaryCta />
          </div>
        </div>
      </section>
    </main>
  );
}
