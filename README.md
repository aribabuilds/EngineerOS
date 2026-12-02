# Ariba Anjum: AI and process automation for SMEs

Personal site, "Ariba's universe". Next.js 14 (App Router) + TypeScript + Tailwind, fully static.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run typecheck
```

## Where things live

| What | File |
| --- | --- |
| Every link and asset Ariba fills in later | `src/site.config.ts` |
| All visible copy (one file, ready for a German version) | `src/content/site.ts` |
| Design tokens, glass, gradient stroke | `src/app/globals.css` |
| Pages | `src/app/` (`/`, `/work/vountain`, `/work/offer-compare`, `/work/briefpilot`, `/about`, `/impressum`, `/datenschutz`) |

Empty values in `site.config.ts` render finished-looking placeholders: disabled "Coming soon" buttons and starfield asset frames. Until `bookingUrl` is set, the main call-to-action opens an email with the subject "Process call".

## Before sharing publicly

- **Impressum and Datenschutz:** both pages say "Content coming soon." and carry a `TODO(legal)` comment. They must be filled first.
- **Heading font:** buy the MADE Okine Sans web licence and drop `MADEOkineSans-Bold.woff2` and `MADEOkineSans-Medium.woff2` into `public/fonts/okine/`. Until then headings fall back to Space Grotesk.
- **Domain:** set the real domain in `src/lib/seo.ts`.

## Fonts and privacy

All fonts are self-hosted (Space Grotesk, Carlito, JetBrains Mono via Fontsource). No CDN, no trackers, no embeds, so no cookie banner is needed.

## Videos

If a raw video is added, compress it before putting it in `public/`:

```bash
ffmpeg -i input.mov -vf "scale='min(720,iw)':-2,fps=30" -c:v libx264 -crf 28 -preset veryfast -movflags +faststart -an out.mp4
ffmpeg -i out.mp4 -vframes 1 -q:v 3 poster.jpg
```
