// TODO(legal): fill this page with the real Datenschutz text before the site is shared publicly.
import type { Metadata } from "next";
import { meta, shell } from "@/content/site";

export const metadata: Metadata = {
  title: meta.datenschutzTitle,
  alternates: { canonical: "/datenschutz" },
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <main id="main" className="section">
      <div className="container-x">
        <h1 className="h2">Datenschutz</h1>
        <p className="mt-6 text-muted">{shell.comingSoonPage}</p>
      </div>
    </main>
  );
}
