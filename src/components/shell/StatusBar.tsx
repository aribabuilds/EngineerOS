"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { shell } from "@/content/site";
import { siteConfig } from "@/site.config";

function berlinTime(): { time: string; zone: string } {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
  // "CET" in winter, "CEST" in summer.
  const zone =
    new Intl.DateTimeFormat("en-GB", { timeZone: siteConfig.timezone, timeZoneName: "short" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "CET";
  return { time, zone: zone.startsWith("GMT") ? "CET" : zone };
}

/** Live Europe/Berlin clock, updated on each minute boundary. */
function useBerlinClock() {
  const [clock, setClock] = useState<{ time: string; zone: string } | null>(null);
  useEffect(() => {
    let timer: number;
    const update = () => {
      setClock(berlinTime());
      timer = window.setTimeout(update, 60_000 - (Date.now() % 60_000) + 50);
    };
    update();
    return () => window.clearTimeout(timer);
  }, []);
  return clock;
}

export default function StatusBar() {
  const s = shell.statusBar;
  const clock = useBerlinClock();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [pathname]);

  return (
    <header className="statusbar">
      <div className="container-x flex h-full items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="pulse-dot" aria-hidden="true" />
          <Link href="/" className="inline-flex min-h-[44px] items-center whitespace-nowrap" aria-label={`${s.home}, home`}>
            {s.home}
          </Link>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap text-sec">{s.tag}</span>
        </div>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {s.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 whitespace-nowrap lg:flex">
          <span>
            {s.city} · <span className="tabular-nums text-ink2">{clock ? clock.time : "--:--"}</span>{" "}
            {clock ? clock.zone : "CET"}
          </span>
          <span aria-hidden="true" className="text-white/20">
            |
          </span>
          <span className="text-tick">{s.availability}</span>
        </div>

        {/* Native <details>, so the menu also works without JavaScript. */}
        <details ref={menuRef} className="mobile-menu relative lg:hidden">
          <summary className="flex min-h-[44px] items-center rounded-lg border border-white/10 px-3 text-ink2">
            {s.menu}
          </summary>
          <nav
            aria-label="Main"
            className="glass glass-dark absolute right-0 top-[calc(100%+8px)] flex w-56 flex-col p-2"
          >
            {s.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-[44px] items-center rounded-lg px-3 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <p className="mt-1 border-t border-white/10 px-3 pb-1 pt-3 text-[12px] text-muted">
              {s.city} · {clock ? `${clock.time} ${clock.zone}` : "CET"} ·{" "}
              <span className="text-tick">{s.availability}</span>
            </p>
          </nav>
        </details>
      </div>
    </header>
  );
}
