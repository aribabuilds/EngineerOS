import { siteConfig } from "@/site.config";
import PrimaryCta from "@/components/ui/PrimaryCta";
import CountUp from "@/components/ui/CountUp";

export function StatCard({ value, text }: { value: string; text: string }) {
  return (
    <div className="glass p-6">
      <p className="font-heading text-[36px] font-bold leading-none tracking-[-0.02em] text-ink">
        <CountUp value={value} />
      </p>
      <p className="mt-3 text-sec">{text}</p>
    </div>
  );
}

export function SmallPrint({ children }: { children: React.ReactNode }) {
  return <p className="mono mt-10 max-w-[760px] text-[12px] leading-relaxed text-muted">{children}</p>;
}

/** Closing CTA block at the end of a case or demo page. */
export function ClosingCta({ title, id = "next" }: { title: string; id?: string }) {
  return (
    <section id={id} data-rail="NEXT" aria-labelledby={`${id}-h2`} className="section text-center">
      <div className="container-x">
        <h2 id={`${id}-h2`} className="h2 mx-auto max-w-[760px]">
          {title}
        </h2>
        <div className="mt-10">
          <PrimaryCta />
        </div>
      </div>
    </section>
  );
}

export function testimonialHref(key: keyof typeof siteConfig.testimonials) {
  return siteConfig.testimonials[key];
}
