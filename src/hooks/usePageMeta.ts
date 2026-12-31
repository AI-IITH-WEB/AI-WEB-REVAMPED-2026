import { useEffect } from "react";
import { DEPARTMENT, SITE_ORIGIN } from "@/data/site";

function setTag(selector: string, create: () => HTMLElement, value: string) {
  let tag = document.head.querySelector<HTMLElement>(selector);
  if (!tag) {
    tag = create();
    document.head.append(tag);
  }
  tag.setAttribute(tag instanceof HTMLLinkElement ? "href" : "content", value);
}

const meta = (attribute: "name" | "property", key: string) => () => {
  const tag = document.createElement("meta");
  tag.setAttribute(attribute, key);
  return tag;
};

/** Sets the title, description and canonical URL. Omit `path` for a 404. */
export function usePageMeta(title: string, description: string, path?: string) {
  useEffect(() => {
    const fullTitle = `${title} | ${DEPARTMENT}, IIT Hyderabad`;
    document.title = fullTitle;
    setTag(
      'meta[name="description"]',
      meta("name", "description"),
      description,
    );
    setTag(
      'meta[property="og:title"]',
      meta("property", "og:title"),
      fullTitle,
    );
    setTag(
      'meta[property="og:description"]',
      meta("property", "og:description"),
      description,
    );

    if (path) {
      setTag(
        'link[rel="canonical"]',
        () => {
          const link = document.createElement("link");
          link.rel = "canonical";
          return link;
        },
        `${SITE_ORIGIN}${path}`,
      );
      document.head.querySelector('meta[name="robots"]')?.remove();
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
      setTag('meta[name="robots"]', meta("name", "robots"), "noindex");
    }
  }, [title, description, path]);
}
