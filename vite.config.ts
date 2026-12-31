import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** Folder the site is served from. Use "/" when it has its own domain. */
const BASE_PATH = "/AI-WEB-REVAMPED-2026/";

/** Pages that must open directly with a normal 200 response. */
const PAGES = ["about", "programs", "people", "admissions", "contact"];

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
      for (const page of [...PAGES, "404"]) {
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
