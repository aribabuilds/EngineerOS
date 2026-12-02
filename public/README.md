# Static assets

- `fonts/okine/`: drop the licensed `MADEOkineSans-Bold.woff2` and `MADEOkineSans-Medium.woff2` here.
- `video/`: compressed BriefPilot demo (`briefpilot-demo.mp4`, `.webm`, poster). Point `assets.briefpilotVideo` in `src/site.config.ts` at it to use it.

The Open Graph image and tab icon are generated at build time (`src/app/opengraph-image.tsx`, `src/app/icon.tsx`).
