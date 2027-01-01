import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** Folder the site is served from. Use "/" when it has its own domain. */
const BASE_PATH = "/AI-WEB-REVAMPED-2026/";

/** Pages that must open directly with a normal 200 response. */
const PAGES = [
  "about",
  "about/department",
  "about/hod-message",
  "about/programs-overview",
  "about/logo",
  "programs",
  "people",
  "people/prospective-faculty",
  "admissions",
  "contact",
  "news/archive",
  "events",
  "events/foundations-of-ethical-ai-2026",
  "events/long-horizon-open-ended-learning",
  "events/ideathon-ai-day-2025",
  "events/entrepreneurship-and-ai",
  "events/ai-adoption-in-industry",
  "events/building-useful-robots",
  "awards",
  "foundation-research",
  "applied-research",
  "research-labs",
  "infrastructure",
  "projects",
  "internship",
];

/** Pages that also have sub-pages, and so share their name with a folder. */
const PARENTS = PAGES.filter((page) =>
  PAGES.some((other) => other.startsWith(`${page}/`)),
);

/**
 * GitHub Pages has no rewrite rules, but it serves about.html for /about and
 * 404.html for any unknown path. Each is a copy of index.html, so the router
 * starts at whatever address was opened.
 */
function githubPagesFallback(): Plugin {
  return {
    name: "github-pages-fallback",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") {
        this.error("index.html was not found in the build output");
      }
      for (const page of [
        ...PAGES,
        ...PARENTS.map((parent) => `${parent}/index`),
        "404",
      ]) {
        this.emitFile({
          type: "asset",
          fileName: `${page}.html`,
          source: index.source,
        });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), githubPagesFallback()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
