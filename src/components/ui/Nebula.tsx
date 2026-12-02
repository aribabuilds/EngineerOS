import type { Accent } from "@/content/site";

/** A soft blurred cloud setting a section's colour mood (decorative). */
export default function Nebula({
  color,
  className = "",
  style,
}: {
  color: Accent;
  className?: string;
  style?: React.CSSProperties;
}) {
  return <div aria-hidden="true" className={`nebula nebula-${color} ${className}`} style={style} />;
}
