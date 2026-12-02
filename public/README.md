# Static assets

- `fonts/okine/`: drop the licensed `MADEOkineSans-Bold.woff2` and `MADEOkineSans-Medium.woff2` here.
- `video/`: compressed BriefPilot demo (`briefpilot-demo.mp4`, `.webm`, poster), used on `/demo/briefpilot`.
- `offer-compare/`: stills for the Offer Compare page. `three-offers.webp` is a frame from the walkthrough video (4 s); `table-popover.png` is a native-size crop of `table-full.webp`. The walkthrough video and its poster (frame at 37 s) live in `video/`.
- `briefpilot/`: the Finanzamt test-letter result. `result-panel.png` and `result-scan.png` are crops of `result-full.webp`, shown near native size so their text stays sharp.

The Open Graph image and tab icon are generated at build time (`src/app/opengraph-image.tsx`, `src/app/icon.tsx`).
