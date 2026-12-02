import type { Accent } from "@/content/site";

const COLORS: Record<Accent, [string, string]> = {
  blue: ["#93B4FF", "#3B6BFF"],
  pink: ["#FFB3DB", "#FF4FB0"],
  purple: ["#D8B4FE", "#A855F7"],
  orange: ["#FFD199", "#FF8A00"],
};

/** Small planet with an orbit ring; the ring turns slowly on card hover. */
export default function PlanetGlyph({ accent, id }: { accent: Accent; id: string }) {
  const [light, dark] = COLORS[accent];
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`pg-${id}`} cx="35%" cy="32%" r="70%">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={dark} />
          <stop offset="1" stopColor="#0A0A0C" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="13" fill={`url(#pg-${id})`} style={{ filter: `drop-shadow(0 0 8px ${dark})` }} />
      <g className="planet-ring">
        <ellipse cx="32" cy="32" rx="27" ry="9" fill="none" stroke={dark} strokeOpacity="0.85" strokeWidth="1.2" transform="rotate(-22 32 32)" />
        <circle cx="56.5" cy="22.2" r="2.2" fill={light} />
      </g>
    </svg>
  );
}
