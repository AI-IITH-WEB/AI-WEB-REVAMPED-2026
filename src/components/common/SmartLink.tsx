import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { isExternal } from "@/utils/links";

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Router link for internal routes; a new-tab link for external URLs. */
const SmartLink = ({
  href,
  className = "text-link",
  children,
}: SmartLinkProps) => {
  if (!isExternal(href)) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
};

export default SmartLink;
