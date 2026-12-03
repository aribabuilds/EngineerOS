import type { Metadata, Viewport } from "next";
import "./globals.css";
import { meta, shell } from "@/content/site";
import { siteConfig } from "@/site.config";
import { SITE_URL } from "@/lib/seo";
import Starfield from "@/components/shell/Starfield";
import StatusBar from "@/components/shell/StatusBar";
import TrajectoryRail from "@/components/shell/TrajectoryRail";
import Footer from "@/components/shell/Footer";
import ScrollReveal from "@/components/shell/ScrollReveal";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: meta.title, template: "%s" },
  description: meta.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: siteConfig.name,
    title: meta.title,
    description: meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Technical Business Analyst",
  description: meta.description,
  email: `mailto:${siteConfig.email}`,
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Siegen", addressCountry: "DE" },
  knowsLanguage: ["en", "de"],
  sameAs: [siteConfig.linkedin],
};

// Marks JS as available before paint, so progressive-enhancement pieces
// (the self-typing terminal) can start hidden without a flash. Without JS
// everything simply renders in its final state.
const jsBoot = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsBoot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {shell.skipToContent}
        </a>
        <Starfield />
        <div className="page">
          <StatusBar />
          <TrajectoryRail />
          <ScrollReveal />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
