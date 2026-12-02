/** A page section that also registers itself as a star on the trajectory rail. */
export default function Section({
  id,
  rail,
  className = "",
  children,
  labelledBy,
}: {
  id: string;
  rail: string;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} data-rail={rail} aria-labelledby={labelledBy} className={`section ${className}`}>
      {children}
    </section>
  );
}
