import Link from "next/link";
import { home } from "@/content/site";
import LiveHero from "@/components/ui/LiveHero";
import MetricPanel from "@/components/ui/MetricPanel";
import PrimaryCta from "@/components/ui/PrimaryCta";
import Ribbon from "@/components/home/Ribbon";
import Changelog from "@/components/home/Changelog";
import {
  CostSection,
  MethodSection,
  ProofSection,
  PackagesSection,
  MissionControlSection,
  SignalsSection,
  QuestionsSection,
  LaunchSection,
} from "@/components/home/HomeSections";

export default function HomePage() {
  const h = home.hero;
  return (
    <main id="main">
      <LiveHero
        rail={h.railLabel}
        boot={h.bootCommand}
        tagline={h.bootTagline}
        terminal={{ label: h.terminalLabel, lines: h.terminal, done: h.terminalDone }}
        h1={h.h1}
        nebula="purple"
        backdrop={
          <Ribbon className="hero-ribbon" />
        }
        belowH1={
          <>
            <p className="mt-6 max-w-[560px] text-[19px] text-sec">{h.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PrimaryCta />
              <Link href="/work/briefpilot" className="mono-link">
                <span>{h.secondaryCta}</span>
              </Link>
            </div>
          </>
        }
        right={
          <>
            {h.metrics.map((m) => (
              <MetricPanel key={m.label} m={m} />
            ))}
            <Changelog title={h.changelogTitle} note={h.changelogNote} lines={h.changelog} />
          </>
        }
      />
      <CostSection />
      <MethodSection />
      <ProofSection />
      <PackagesSection />
      <MissionControlSection />
      <SignalsSection />
      <QuestionsSection />
      <LaunchSection />
    </main>
  );
}
