export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Documents kept in `public/documents`, as opposed to pages of the site. */
export const isFile = (href: string) => href.startsWith("/documents/");

/** Full URL of a file in `public/`, given its path from there ("/images/a.webp"). */
export const publicUrl = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
