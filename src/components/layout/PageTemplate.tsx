import { type ReactNode, useRef } from "react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import PageIndex from "./PageIndex";

interface PageTemplateProps {
  title: string;
  /** Name in the breadcrumbs, when it differs from the title. */
  label?: string;
  parent?: { title: string; path: string };
  /** Shown under the title. */
  intro?: ReactNode;
  children?: ReactNode;
}

/** The layout of every page except the home page. */
const PageTemplate = ({
  title,
  label = title,
  parent,
  intro,
  children,
}: PageTemplateProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className="border-b border-line bg-tint">
        <div className="container-page py-6 sm:py-8">
          <Breadcrumbs current={label} parent={parent} />
          <h1 className="mt-4">{title}</h1>
          {intro && <div className="mt-3 text-lg">{intro}</div>}
        </div>
      </div>
      {children && (
        <div className="container-page flex flex-col gap-8 py-10 xl:flex-row-reverse xl:items-start xl:gap-10">
          <PageIndex contentRef={contentRef} />
          <div ref={contentRef} className="min-w-0 flex-1">
            {children}
          </div>
        </div>
      )}
    </>
  );
};

export default PageTemplate;
