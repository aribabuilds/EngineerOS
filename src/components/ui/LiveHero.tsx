import type { SplitHeading, TerminalLine, Accent } from "@/content/site";
import Terminal from "@/components/ui/Terminal";
import GridFloor from "@/components/ui/GridFloor";
import Nebula from "@/components/ui/Nebula";

/**
 * The "live system" hero shared by Home and the case studies (brief §4.1,
 * §5): boot line, self-typing terminal, H1 with a gradient clause, then the
 * page's own extras on the left; metric panels and logs on the right.
 * Behind it: grid floor, a nebula, and a left-to-right dark gradient that
 * keeps the text column readable.
 */
export default function LiveHero({
  rail,
  boot,
  tagline,
  terminal,
  h1,
  belowH1,
  right,
  backdrop,
  nebula = "purple",
  terminalLast = false,
}: {
  /** Put the terminal after the H1 and below-H1 content instead of before. */
  terminalLast?: boolean;
  rail: string;
  boot: string;
  tagline: string;
  terminal: { label: string; lines: TerminalLine[]; done: string };
  h1: SplitHeading;
  belowH1?: React.ReactNode;
  right: React.ReactNode;
  backdrop?: React.ReactNode;
  nebula?: Accent;
}) {
  return (
    <section
      id="core"
      data-rail={rail}
      aria-labelledby="hero-h1"
      className="relative overflow-hidden pb-24 pt-10 md:pb-32 md:pt-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
        <Nebula color={nebula} className="left-[-10%] top-[-10%] h-[620px] w-[720px]" />
        {backdrop}
        <GridFloor />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,10,12,.92) 0%, rgba(10,10,12,.7) 38%, rgba(10,10,12,.15) 70%, rgba(10,10,12,0) 100%)",
          }}
        />
      </div>

      <div className="container-x relative grid gap-12 lg:grid-cols-[minmax(0,600px)_minmax(0,380px)] lg:justify-between lg:gap-10">
        <div className="hero-in min-w-0">
          <p className="mono mb-6 flex flex-wrap gap-x-3 text-[14px]">
            <span className="font-bold text-[var(--blue-text)]">{boot}</span>
            <span className="text-muted">{tagline}</span>
          </p>
          {terminalLast ? null : <Terminal label={terminal.label} lines={terminal.lines} done={terminal.done} />}
          <h1 id="hero-h1" className={`h1 ${terminalLast ? "" : "mt-10"}`}>
            {h1.lead} <span className="text-gradient">{h1.accent}</span>
          </h1>
          {belowH1}
          {terminalLast ? (
            <div className="mt-10">
              <Terminal label={terminal.label} lines={terminal.lines} done={terminal.done} />
            </div>
          ) : null}
        </div>
        <div className="hero-in-right flex min-w-0 flex-col gap-3 lg:pt-2">{right}</div>
      </div>
    </section>
  );
}
