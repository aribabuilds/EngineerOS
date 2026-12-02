// import Link from "next/link"; // used by the hidden Impressum/Datenschutz links below
import { shell } from "@/content/site";
import { siteConfig } from "@/site.config";

export default function Footer() {
  const f = shell.footer;
  return (
    <footer className="relative z-[1] border-t border-white/[0.08]">
      <div className="container-x py-14">
        <p className="font-heading text-[22px] font-bold leading-snug tracking-[-0.02em] text-ink md:text-[26px]">
          {f.mottoLead} <span className="text-gradient">{f.mottoAccent}</span>
        </p>
        <div className="mono mt-8 flex flex-col gap-4 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{f.identity}</span>
          <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
            {/* Hidden for now (Ariba): Impressum, Datenschutz and LinkedIn. Remove the comment to bring them back.
            <li>
              <Link href="/impressum" className="inline-flex min-h-[44px] items-center px-1.5 hover:text-ink">
                {f.links.impressum}
              </Link>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <Link href="/datenschutz" className="inline-flex min-h-[44px] items-center px-1.5 hover:text-ink">
                {f.links.datenschutz}
              </Link>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center px-1.5 hover:text-ink"
              >
                {f.links.linkedin}
              </a>
            </li>
            <li aria-hidden="true">·</li>
            */}
            <li>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-[44px] items-center px-1.5 hover:text-ink">
                {f.links.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
