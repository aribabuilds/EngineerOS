import { ImageResponse } from "next/og";
import { shell, meta } from "@/content/site";

export const alt = meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 1200×630 dark card: the motto inside a gradient stroke (brief §10). */
export default function OgImage() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    x: (i * 197) % 1200,
    y: (i * 113 + (i % 7) * 41) % 630,
    r: i % 9 === 0 ? 3 : 2,
    o: 0.25 + ((i * 37) % 60) / 100,
  }));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0A0A0C", position: "relative" }}>
        {stars.map((s, i) => (
          <div key={i} style={{ position: "absolute", left: s.x, top: s.y, width: s.r, height: s.r, borderRadius: 4, background: "white", opacity: s.o }} />
        ))}
        <div style={{ position: "absolute", left: -120, top: -160, width: 700, height: 520, borderRadius: 600, background: "radial-gradient(closest-side, rgba(168,85,247,.35), transparent)" }} />
        <div style={{ position: "absolute", right: -160, bottom: -200, width: 760, height: 560, borderRadius: 600, background: "radial-gradient(closest-side, rgba(255,79,176,.25), transparent)" }} />
        <div style={{ display: "flex", margin: 60, flex: 1, borderRadius: 28, padding: 2, background: "linear-gradient(110deg, #FF4FB0, #A855F7 35%, #3B6BFF 65%, #FF8A00)" }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, borderRadius: 26, background: "rgba(14,14,18,0.94)", padding: "56px 64px" }}>
            <div style={{ display: "flex", fontSize: 24, color: "#93B4FF", letterSpacing: 2 }}>ariba://universe · AUTOMATION</div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 58, fontWeight: 700, color: "white", lineHeight: 1.15, letterSpacing: -1 }}>
              <span>{shell.footer.mottoLead}</span>
              <span style={{ background: "linear-gradient(90deg, #3B6BFF, #A855F7 50%, #FF4FB0)", backgroundClip: "text", color: "transparent" }}>
                {shell.footer.mottoAccent}
              </span>
            </div>
            <div style={{ display: "flex", fontSize: 26, color: "#C4C4CC" }}>{meta.title}</div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
