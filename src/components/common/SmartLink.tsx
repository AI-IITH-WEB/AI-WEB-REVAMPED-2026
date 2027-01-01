import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { isExternal, isFile, publicUrl } from "@/utils/links";

interface SmartLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Router link for pages; a new-tab link for other websites and files. */
const SmartLink = ({
  href,
  className = "text-link",
  children,
}: SmartLinkProps) => {
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  if (!isExternal(href) && !isFile(href)) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={isFile(href) ? publicUrl(href) : href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
};

export default SmartLink;
