import { Link } from "react-router-dom";
import SmartLink from "./SmartLink";

const linkClass = "underline underline-offset-4 hover:text-accent";

interface BreadcrumbsProps {
  current: string;
  parent?: { title: string; path: string };
}

const Breadcrumbs = ({ current, parent }: BreadcrumbsProps) => (
  <nav aria-label="Breadcrumb" className="text-sm text-muted">
    <ol className="flex flex-wrap items-center gap-x-2">
      <li>
        <SmartLink href="https://www.iith.ac.in/" className={linkClass}>
          IIT Hyderabad
        </SmartLink>
      </li>
      <li aria-hidden="true">/</li>
      <li>
        <Link to="/" className={linkClass}>
          Artificial Intelligence
        </Link>
      </li>
      <li aria-hidden="true">/</li>
      {parent && (
        <>
          <li>
            <Link to={parent.path} className={linkClass}>
              {parent.title}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
        </>
      )}
      <li aria-current="page">{current}</li>
    </ol>
  </nav>
);

export default Breadcrumbs;
