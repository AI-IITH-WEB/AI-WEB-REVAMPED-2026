import type { ReactNode } from "react";

interface HomeCardProps {
  id: string;
  title: string;
  /** Colour of the bar along the top edge. */
  bar: string;
  isEmpty: boolean;
  footer?: ReactNode;
  children: ReactNode;
}

const HomeCard = ({
  id,
  title,
  bar,
  isEmpty,
  footer,
  children,
}: HomeCardProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`card ${bar}`}>
    <h2 id={`${id}-title`}>{title}</h2>
    {isEmpty ? (
      <p className="mt-5 text-muted">No items at present</p>
    ) : (
      <ul className="mt-2 divide-y divide-line">{children}</ul>
    )}
    {footer && <div className="mt-4 border-t border-line pt-4">{footer}</div>}
  </section>
);

export default HomeCard;
