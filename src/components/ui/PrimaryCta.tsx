import { shell } from "@/content/site";
import { primaryCtaHref, primaryCtaIsExternal } from "@/site.config";

/** "Book a free 20-min process call": booking page, or mailto until it exists. */
export default function PrimaryCta({ className = "" }: { className?: string }) {
  return (
    <a
      href={primaryCtaHref}
      className={`btn-primary g-stroke ${className}`}
      {...(primaryCtaIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {shell.primaryCta}
      <span aria-hidden="true">→</span>
    </a>
  );
}
