# Static assets

- `fonts/okine/`: drop the licensed `MADEOkineSans-Bold.woff2` and `MADEOkineSans-Medium.woff2` here.
- `video/`: the Offer Compare walkthrough and its poster.
- `work/briefpilot/`: the BriefPilot case study media. `result-screen.webp` (and `.png`) is the result screen cut from Ariba's screenshot; `hotspots.json` holds the numbered dots (x and y in percent, label, text); `briefpilot-demo.mp4` and its poster are the demo video.
- `work/vountain/`: the onboarding walkthrough video and poster.
- `offer-compare/`: stills for the Offer Compare page. `three-offers.webp` is a frame from the walkthrough video (4 s); `table-popover.png` is a native-size crop of `table-full.webp`. The walkthrough video and its poster (frame at 37 s) live in `video/`.

The Open Graph image and tab icon are generated at build time (`src/app/opengraph-image.tsx`, `src/app/icon.tsx`).
