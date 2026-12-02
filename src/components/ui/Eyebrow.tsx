import type { Accent } from "@/content/site";

export default function Eyebrow({ children, accent }: { children: React.ReactNode; accent: Accent }) {
  return <p className={`eyebrow accent-${accent} text-accent mb-5`}>{children}</p>;
}
