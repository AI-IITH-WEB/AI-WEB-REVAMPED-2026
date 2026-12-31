import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { navigation } from "@/data/site";
import Breadcrumbs from "./Breadcrumbs";

interface PageHeaderProps {
  title: string;
  /** Route of the page; used for breadcrumbs and the on-page links. */
  path: string;
  children: ReactNode;
}

const PageHeader = ({ title, path, children }: PageHeaderProps) => {
  const page = navigation.find((item) => item.path === path);

  return (
    <div className="border-b border-line bg-tint">
      <div className="container-page pb-6 pt-6 sm:pt-8">
        <Breadcrumbs current={page?.title ?? title} />
        <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-primary sm:text-5xl">
          {title}
        </h1>
        <div className="mt-4 max-w-2xl text-lg text-ink">{children}</div>
        {page && (
          <nav aria-label="On this page" className="mt-8">
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {page.sections.map((section) => (
                <li key={section.id}>
                  <Link
                    to={{ hash: section.id }}
                    className="text-link inline-block py-2"
                  >
                    {section.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
