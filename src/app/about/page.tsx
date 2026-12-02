import type { Metadata } from "next";
import { about as a, meta } from "@/content/site";
import { siteConfig } from "@/site.config";
import Eyebrow from "@/components/ui/Eyebrow";
import Nebula from "@/components/ui/Nebula";
import QuoteCard from "@/components/ui/QuoteCard";
import PrimaryCta from "@/components/ui/PrimaryCta";
import Constellation from "@/components/about/Constellation";

export const metadata: Metadata = {
  title: meta.aboutTitle,
  description: meta.aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: { title: meta.aboutTitle, description: meta.aboutDescription, url: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <section id="origin" data-rail={a.railLabel} aria-labelledby="about-h1" className="section relative !pt-16 md:!pt-24">
        <Nebula color="purple" className="left-[-10%] top-[0%] h-[620px] w-[760px]" />
        <div className="container-x">
          <Eyebrow accent="purple">{a.eyebrow}</Eyebrow>
          <h1 id="about-h1" className="h1 max-w-[820px]">
            {a.h1}
          </h1>
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,640px)_1fr] lg:gap-16">
            <div className="space-y-6 text-[19px] text-sec">
              {a.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="lg:pt-10">
              <Constellation labels={a.constellation} />
            </div>
          </div>
          <QuoteCard
            featured
            className="mt-16 max-w-[860px]"
            quote={a.quote}
            name={a.quoteBy.name}
            role={a.quoteBy.role}
            href={siteConfig.testimonials.usama}
          />
        </div>
      </section>
      <section id="next" data-rail={a.ctaRailLabel} aria-label="Book a call" className="pb-28 pt-4">
        <div className="container-x">
          <PrimaryCta />
        </div>
      </section>
    </main>
  );
}
