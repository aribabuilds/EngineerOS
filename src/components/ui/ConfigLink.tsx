import { shell } from "@/content/site";

/**
 * A button-styled link whose URL comes from site.config.ts. With an empty
 * URL it renders disabled (60% opacity, aria-disabled, "Coming soon"
 * tooltip) and never links to "#" (brief §8).
 */
export default function ConfigLink({
  href,
  children,
  className = "btn-ghost",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        tabIndex={0}
        data-tip={shell.comingSoon}
        title={shell.comingSoon}
        className={`${className} is-disabled has-tip`}
      >
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
