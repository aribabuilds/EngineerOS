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
      src: "/work/briefpilot/briefpilot-demo.mp4",
      poster: "/work/briefpilot/briefpilot-demo-poster.jpg",
      alt: "BriefPilot reading a sample tax office letter: upload, plain English summary, task and extracted fields traced to the scan",
    },
    // The annotated result screen on the BriefPilot case study. Hotspot
    // positions and texts live in /public/work/briefpilot/hotspots.json.
    briefpilotResult: {
      src: "/work/briefpilot/result-screen.webp",
      width: 660,
      height: 1626,
      alt: "BriefPilot result for a tax office reminder letter: sender Finanzamt Berlin-Mitte, deadline 2026-12-10, amount 250.00 EUR, a no-legal-advice notice, a plain English summary, an urgent task, extracted fields with a score each, the original scan with the values highlighted, the raw text and a delete button.",
    },
  },
  // Live BriefPilot links stay empty for now: an empty URL shows a disabled
  // "Coming soon" button. Evaluation numbers: while evalResult is empty, no
  // accuracy figure is shown anywhere.
  briefpilot: { liveUrl: "", sampleUrl: "", evalResult: "", evalCorrect: "", evalMadeUp: "" },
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
