export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Full URL of a file in `public/`, given its path from there ("/images/a.webp"). */
export const publicUrl = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
