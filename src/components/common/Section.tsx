import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: ReactNode;
  tinted?: boolean;
  children: ReactNode;
}

const Section = ({
  id,
  title,
  intro,
  tinted = false,
  children,
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={`py-14 sm:py-16 ${tinted ? "bg-tint" : ""}`}
  >
    <div className="container-page">
      <h2
        id={`${id}-title`}
        className="font-serif text-3xl font-bold leading-tight text-primary"
      >
        {title}
      </h2>
      {intro && <div className="mt-3 max-w-prose text-muted">{intro}</div>}
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

export default Section;
