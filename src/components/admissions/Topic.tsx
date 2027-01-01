import type { ReactNode } from "react";

interface TopicProps {
  title: string;
  children: ReactNode;
}

/** A sub-section of the long admission sections. */
const Topic = ({ title, children }: TopicProps) => (
  <div className="border-t border-line py-7 first:border-t-0 first:pt-0">
    <h3>{title}</h3>
    <div className="mt-3 space-y-4">{children}</div>
  </div>
);

export default Topic;
