export function SectionHeading({ title, className }: { title: string; className?: string }) {
  return (
    <h2 className={`text-lg font-semibold text-foreground sm:text-xl ${className ?? ""}`}>{title}</h2>
  );
}
