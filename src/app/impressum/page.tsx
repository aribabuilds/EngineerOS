// TODO(legal): fill this page with the real Impressum text before the site is shared publicly.
import type { Metadata } from "next";
import { meta, shell } from "@/content/site";

export const metadata: Metadata = {
  title: meta.impressumTitle,
  alternates: { canonical: "/impressum" },
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <main id="main" className="section">
      <div className="container-x">
        <h1 className="h2">Impressum</h1>
        <p className="mt-6 text-muted">{shell.comingSoonPage}</p>
      </div>
    </main>
  );
}
