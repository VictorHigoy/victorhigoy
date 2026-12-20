import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="section-label">{children}</span>;
}

export default function SectionHeading({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <header data-reveal>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="section-title">{children}</h2>
    </header>
  );
}
