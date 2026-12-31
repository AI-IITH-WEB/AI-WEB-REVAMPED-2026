import type { ReactNode } from "react";

interface TopicProps {
  title: string;
  children: ReactNode;
}

/** Heading on the left, text on the right, for long admission sections. */
const Topic = ({ title, children }: TopicProps) => (
  <div className="grid gap-3 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10">
    <h3 className="font-serif text-xl font-bold leading-snug text-primary">
      {title}
    </h3>
    <div className="max-w-prose space-y-4">{children}</div>
  </div>
);

export default Topic;
