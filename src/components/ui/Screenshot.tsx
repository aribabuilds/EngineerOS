/**
 * A product screenshot on a white card, shown at (close to) its native
 * pixel size so small UI text stays crisp. Clicking opens the full image.
 */
export default function Screenshot({
  src,
  width,
  height,
  alt,
  caption,
  href,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  href: string;
}) {
  return (
    <figure>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-[14px] border border-white/15 bg-white shadow-[0_20px_60px_-20px_rgba(168,85,247,.45)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </a>
      {caption ? <figcaption className="mono mt-3 text-[13px] text-muted">{caption}</figcaption> : null}
    </figure>
  );
}
