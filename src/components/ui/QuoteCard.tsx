export default function QuoteCard({
  quote,
  name,
  role,
  href,
  featured = false,
  className = "",
}: {
  quote: string;
  name: string;
  role: string;
  href: string;
  featured?: boolean;
  className?: string;
}) {
  return (
    <figure className={`glass ${featured ? "g-stroke" : ""} flex flex-col p-7 md:p-8 ${className}`}>
      <blockquote className="flex-1 text-[19px] leading-[1.6] text-ink2">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mono mt-6 text-[13px] leading-relaxed text-muted">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center font-semibold text-ink underline decoration-white/30 underline-offset-4 hover:decoration-white"
        >
          {name}
        </a>{" "}
        · {role}
      </figcaption>
    </figure>
  );
}
