import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

const Section = ({ id, title, intro, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="border-t border-line py-10 first:border-t-0 first:pt-0"
  >
    <h2 id={`${id}-title`}>{title}</h2>
    {intro && <div className="mt-4 text-muted">{intro}</div>}
    <div className="mt-6">{children}</div>
  </section>
);

export default Section;
