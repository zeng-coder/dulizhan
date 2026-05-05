import type { ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

export function SectionShell({ id, eyebrow, title, intro, children }: SectionShellProps) {
  return (
    <section id={id} className="section-shell">
      <div className="section-shell__heading">
        {eyebrow ? <p className="section-shell__eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {intro ? <p className="section-shell__intro">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}
