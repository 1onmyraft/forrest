import { defineConfig } from "astro/config";
import { site } from "./src/site.config";

export default defineConfig({
  site: site.url,
  // "/" in production. The GitHub Pages preview builds with SITE_BASE=/forrest.
  base: process.env.SITE_BASE || "/",
  trailingSlash: "ignore",
  // Astro 7 drops the space at a line break before a link; "true" keeps it.
  compressHTML: true,
  // Policy text must stay exactly as written, so no automatic curly quotes.
  markdown: { smartypants: false },
  // Ship scripts as files, never inline, so the Content-Security-Policy needs only one hash
  // (the valve bootstrap in Base.astro).
  vite: { build: { assetsInlineLimit: 0 } },
});
