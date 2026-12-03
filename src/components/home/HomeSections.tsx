import Link from "next/link";
import { home } from "@/content/site";
import { siteConfig } from "@/site.config";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import Nebula from "@/components/ui/Nebula";
import Chips from "@/components/ui/Chips";
import PrimaryCta from "@/components/ui/PrimaryCta";
import QuoteCard from "@/components/ui/QuoteCard";
import ConfigLink from "@/components/ui/ConfigLink";
import CountUp from "@/components/ui/CountUp";
import CostCalculator from "@/components/home/CostCalculator";
import PlanetGlyph from "@/components/home/PlanetGlyph";

export function CostSection() {
  const c = home.cost;
  return (
    <Section id="cost" rail={c.railLabel} labelledBy="cost-h2">
      <Nebula color="pink" className="right-[-15%] top-[10%] h-[420px] w-[560px] !opacity-[0.1]" />
      <div className="container-x">
        <Eyebrow accent="pink">{c.eyebrow}</Eyebrow>
        <h2 id="cost-h2" className="h2 mb-10 max-w-[760px]">
          {c.h2}
        </h2>
        <div className="max-w-[920px]">
          <CostCalculator />
        </div>
      </div>
    </Section>
  );
}

export function MethodSection() {
  const m = home.method;
  return (
    <Section id="method" rail={m.railLabel} labelledBy="method-h2">
      <Nebula color="blue" className="left-[-10%] top-[5%] h-[560px] w-[720px]" />
      <div className="container-x">
        <Eyebrow accent="purple">{m.eyebrow}</Eyebrow>
        <h2 id="method-h2" className="h2 max-w-[760px]">
          {m.h2}
        </h2>
        <p className="mt-6 max-w-[720px] text-sec">{m.intro}</p>

        <div className="relative mt-14">
          {/* Constellation line joining the three cards (desktop). */}
          <div
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-[46px] hidden h-px md:block"
            style={{
              background: "linear-gradient(90deg, var(--pink), var(--purple), var(--blue))",
              boxShadow: "0 0 12px rgba(168,85,247,.7)",
            }}
          />
          <ol className="relative grid gap-5 md:grid-cols-3">
            {m.steps.map((s) => (
              <li key={s.n} className={`glass accent-${s.accent} p-7`}>
                <p className="mono flex items-center gap-3 text-[15px] font-semibold text-accent">
                  <span className="neon-dot" aria-hidden="true" />
                  {s.n}
                </p>
                <h3 className="h3 mt-5">{s.title}</h3>
                <p className="mt-3 text-sec">{s.body}</p>
              </li>
            ))}
          </ol>

          {/* Loop arrow from card 03 back under the row to card 01. */}
          <div className="mt-4 hidden md:block" aria-hidden="true">
            <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="h-[52px] w-full overflow-visible">
              <defs>
                <linearGradient id="loop-grad" x1="1" x2="0">
                  <stop offset="0" stopColor="#3B6BFF" />
                  <stop offset="0.5" stopColor="#A855F7" />
                  <stop offset="1" stopColor="#FF4FB0" />
                </linearGradient>
              </defs>
              <path
                d="M833,0 C833,40 820,46 780,46 L220,46 C180,46 167,40 167,8"
                fill="none"
                stroke="url(#loop-grad)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <path d="M161,14 L167,4 L173,14" fill="none" stroke="#FF4FB0" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <p className="mono mt-4 text-center text-[13px] text-muted md:-mt-1">
            <span aria-hidden="true" className="mr-2 text-[var(--purple-text)]">
              ↻
            </span>
            {m.loopLabel}
          </p>
        </div>

        <div className="glass g-stroke mt-14 p-7 md:p-8">
          <h3 className="h3">{m.checkTitle}</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {m.checkItems.map((item, i) => (
              <li key={item} className={`accent-${(["blue", "purple", "pink"] as const)[i]} flex gap-3 text-sec`}>
                <span className="neon-dot mt-[9px]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function ProofSection() {
  const p = home.proof;
  return (
    <Section id="proof" rail={p.railLabel} labelledBy="proof-h2">
      <Nebula color="pink" className="right-[-12%] top-[0%] h-[620px] w-[760px]" />
      <div className="container-x">
        <Eyebrow accent="pink">{p.eyebrow}</Eyebrow>
        <h2 id="proof-h2" className="h2">
          {p.h2}
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {p.worlds.map((w, i) => (
            <article key={w.title} className={`world-card glass accent-${w.accent} flex flex-col p-7`}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="h3">{w.title}</h3>
                <div className="-mr-2 -mt-3 flex-none">
                  <PlanetGlyph accent={w.accent} id={`w${i}`} />
                </div>
              </div>
              <p className="mt-4 text-sec">{w.body}</p>
              <Chips items={w.chips} className="mt-5" />
              {w.role ? (
                <p className="mt-5 text-[16px] text-sec">
                  <strong className="text-ink2">{w.roleLabel}</strong> {w.role}
                </p>
              ) : null}
              <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-6">
                <Link href={w.link.href} className="mono-link">
                  <span>{w.link.label}</span>
                </Link>
                {w.tryLink ? (
                  <ConfigLink href={siteConfig.briefpilot[w.tryLink.config]} className="mono-link !text-[13px] !text-muted">
                    <span>{w.tryLink.label}</span>
                  </ConfigLink>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <ul className="glass mt-5 grid gap-5 p-7 md:grid-cols-2">
          {p.more.map((m) => (
            <li key={m.name} className="text-sec">
              <strong className="text-ink">{m.name}</strong> {m.text}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function PackagesSection() {
  const p = home.packages;
  return (
    <Section id="packages" rail={p.railLabel} labelledBy="packages-h2">
      <Nebula color="orange" className="left-[20%] top-[10%] h-[560px] w-[760px] !opacity-[0.12]" />
      <div className="container-x">
        <Eyebrow accent="orange">{p.eyebrow}</Eyebrow>
        <h2 id="packages-h2" className="h2">
          {p.h2}
        </h2>
        <div className="mt-12 grid items-start gap-5 lg:grid-cols-3">
          {p.items.map((pkg) => (
            <div key={pkg.name}>
              <article className={`glass ${pkg.featured ? "g-stroke" : ""} p-7`}>
                <h3 className="h3">{pkg.name}</h3>
                <p className="mono mt-2 text-[13px] text-muted">{pkg.duration}</p>
                <p className="font-heading mt-5 text-[34px] font-bold tracking-[-0.02em] text-ink">
                  <CountUp value={pkg.price} />
                </p>
                <ul className="mt-6 space-y-3">
                  {pkg.items.map((item) => (
                    <li key={item} className="accent-orange flex gap-3 text-[17px] text-sec">
                      <span className="neon-dot mt-[9px]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
              {pkg.note ? <p className="mt-4 px-1 text-[16px] italic leading-relaxed text-muted">{pkg.note}</p> : null}
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[820px] text-muted">
          <strong className="text-sec">{p.forLabel}</strong> {p.forText} <strong className="text-sec">{p.notForLabel}</strong>{" "}
          {p.notForText}
        </p>
        <div className="mt-8">
          <PrimaryCta />
        </div>
      </div>
    </Section>
  );
}

export function MissionControlSection() {
  const m = home.missionControl;
  return (
    <Section id="mission-control" rail={m.railLabel} labelledBy="mission-h2">
      <div className="container-x">
        <Eyebrow accent="blue">{m.eyebrow}</Eyebrow>
        <h2 id="mission-h2" className="h2 max-w-[760px]">
          {m.h2}
        </h2>
        <ul className="glass glass-dark mono mt-10 max-w-[760px] divide-y divide-white/[0.06] px-6 py-2 text-[15px]">
          {m.items.map((item) => (
            <li key={item} className="accent-blue flex items-start gap-4 py-4 text-ink2">
              <span
                aria-hidden="true"
                className="mt-[1px] flex h-6 w-6 flex-none items-center justify-center rounded-md border border-[var(--blue)] text-[12px] text-tick"
                style={{ boxShadow: "0 0 10px rgba(59,107,255,.45)" }}
              >
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[760px] text-sec">{m.line}</p>
      </div>
    </Section>
  );
}

export function SignalsSection() {
  const s = home.signals;
  return (
    <Section id="signals" rail={s.railLabel} labelledBy="signals-h2">
      <Nebula color="purple" className="right-[-10%] top-[15%] h-[520px] w-[680px]" />
      <div className="container-x">
        <Eyebrow accent="purple">{s.eyebrow}</Eyebrow>
        <h2 id="signals-h2" className="h2">
          {s.h2}
        </h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {s.quotes.map((q) => (
            <QuoteCard key={q.name} quote={q.quote} name={q.name} role={q.role} href={siteConfig.testimonials[q.link]} />
          ))}
        </div>
        <Chips items={s.credentials} className="mt-8" />
      </div>
    </Section>
  );
}

export function QuestionsSection() {
  const q = home.questions;
  return (
    <Section id="questions" rail={q.railLabel} labelledBy="questions-h2">
      <div className="container-x">
        <Eyebrow accent="blue">{q.eyebrow}</Eyebrow>
        <h2 id="questions-h2" className="h2">
          {q.h2}
        </h2>
        <div className="mt-10 max-w-[860px] space-y-3">
          {q.items.map((item) => (
            <details key={item.q} className="faq glass glass-sm">
              <summary className="flex min-h-[60px] items-center justify-between gap-4 px-6 py-4">
                <span className="font-heading text-[19px] font-semibold tracking-[-0.01em] text-ink">{item.q}</span>
                <span aria-hidden="true" className="faq-plus mono text-[22px] leading-none text-tick">
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-sec">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function LaunchSection() {
  const l = home.launch;
  return (
    <Section id="contact" rail={l.railLabel} labelledBy="launch-h2" className="text-center">
      <div className="container-x relative">
        <Eyebrow accent="pink">{l.eyebrow}</Eyebrow>
        <h2 id="launch-h2" className="h2 mx-auto max-w-[820px]">
          {l.h2}
        </h2>
        <div className="relative mt-12 inline-block">
          <Nebula color="purple" className="left-1/2 top-1/2 h-[280px] w-[520px] -translate-x-1/2 -translate-y-1/2 !opacity-[0.35]" />
          <Nebula color="pink" className="left-[60%] top-1/2 h-[200px] w-[300px] -translate-x-1/2 -translate-y-1/2 !opacity-[0.22]" />
          <PrimaryCta />
        </div>
      </div>
    </Section>
  );
}
