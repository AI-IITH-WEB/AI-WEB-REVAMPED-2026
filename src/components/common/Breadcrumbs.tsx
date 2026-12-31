import { Link } from "react-router-dom";

const Breadcrumbs = ({ current }: { current: string }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-muted">
    <ol className="flex flex-wrap items-center gap-x-2">
      <li>
        <a
          href="https://www.iith.ac.in/"
          className="underline underline-offset-4 hover:text-accent"
        >
          IIT Hyderabad
        </a>
      </li>
      <li aria-hidden="true">/</li>
      <li>
        <Link to="/" className="underline underline-offset-4 hover:text-accent">
          Artificial Intelligence
        </Link>
      </li>
      <li aria-hidden="true">/</li>
      <li aria-current="page">{current}</li>
    </ol>
  </nav>
);

export default Breadcrumbs;
