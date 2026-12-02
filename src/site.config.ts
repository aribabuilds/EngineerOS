/**
 * Every link and asset path Ariba fills in later lives here (brief §9).
 * Empty strings render the finished-looking placeholder states (brief §8):
 * disabled "Coming soon" buttons and starfield asset frames.
 */
export const siteConfig = {
  name: "Ariba Anjum",
  email: "ariba.anjum.se@gmail.com",
  bookingUrl: "", // Google Calendar appointment schedule link, added later
  linkedin: "https://www.linkedin.com/in/aribaa/",
  location: "Siegen, Germany",
  timezone: "Europe/Berlin",
  assets: {
    vountainVisual: {
      src: "/work/vountain/onboarding-walkthrough.mp4",
      poster: "/work/vountain/onboarding-walkthrough-poster.jpg",
      alt: "Walkthrough of the vountain asset onboarding app: a valuation report is uploaded, ten fields are filled in with confidence scores, two unsure fields are checked by the owner, and the listing is published.",
    },
    offerCompareVisual: {
      src: "/video/offer-compare-walkthrough.mp4",
      poster: "/video/offer-compare-poster.jpg",
      alt: "Offer Compare walkthrough: three offers in, the comparison table, a value's source quote, statuses and a drafted follow-up email",
    },
    // Stills for the Offer Compare page. The popover crop is shown at native
    // size so its text stays sharp; the full screenshot opens on click.
    offerCompareStills: {
      threeOffers: { src: "/offer-compare/three-offers.webp", width: 1920, height: 1080 },
      tableFull: "/offer-compare/table-full.webp",
      popover: { src: "/offer-compare/table-popover.png", width: 580, height: 560 },
    },
    briefpilotVideo: {
      src: "/video/briefpilot-demo.mp4",
      poster: "/video/briefpilot-demo-poster.jpg",
      alt: "BriefPilot reading a German letter",
    },
    // BriefPilot result on the Finanzamt test letter, cropped from one
    // screenshot so its text shows at full size. The live "try it" flow is
    // not offered on the site (it would spend API credit per visitor).
    briefpilotResult: {
      panel: { src: "/briefpilot/result-panel.png", width: 660, height: 760 },
      scan: { src: "/briefpilot/result-scan.png", width: 660, height: 500 },
      full: "/briefpilot/result-full.webp",
      alt: "BriefPilot result for a Finanzamt reminder letter: sender Finanzamt Berlin-Mitte, deadline 2026-12-10, amount 250.00 EUR, a plain English explanation, an urgent checklist item and the extracted fields with confidence scores.",
      scanAlt: "The original German letter with the extracted values (sender, letter date, deadline, amount and § 152 AO) highlighted in the scan.",
    },
  },
  testimonials: {
    thomas: "https://www.linkedin.com/in/thomas-janeke/",
    usama: "https://www.linkedin.com/in/muhammad-usama-rashid-9860b6118/",
  },
};

/** Primary CTA target: the booking page, or a mailto fallback until it exists. */
export const primaryCtaHref = siteConfig.bookingUrl
  ? siteConfig.bookingUrl
  : `mailto:${siteConfig.email}?subject=${encodeURIComponent("Process call")}`;
export const primaryCtaIsExternal = Boolean(siteConfig.bookingUrl);
