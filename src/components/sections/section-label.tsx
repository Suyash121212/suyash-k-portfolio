export function SectionLabel({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <p className={`font-ea-mono text-xs tracking-[0.08em] uppercase ${className}`}>
      <span aria-hidden className="text-ea-accent">
        ●{" "}
      </span>
      {children}
    </p>
  );
}
