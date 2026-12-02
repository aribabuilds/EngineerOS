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
    vountainVisual: { src: "", alt: "vountain onboarding flow" },
    offerCompareVisual: { src: "", poster: "", alt: "Offer Compare walkthrough" },
    briefpilotVideo: { src: "", poster: "", alt: "BriefPilot reading a German letter" },
  },
  briefpilot: { liveUrl: "", sampleUrl: "", evalResult: "" },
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
