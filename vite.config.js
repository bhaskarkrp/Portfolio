import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const OUT_DIR = "build";

// Stamps the build date into every <lastmod> of the deployed sitemap.xml,
// so search engines see a fresh date on each deploy without manual edits.
// public/sitemap.xml stays the source of truth for which URLs are listed.
function sitemapLastmod() {
  return {
    name: "sitemap-lastmod",
    apply: "build",
    closeBundle() {
      const file = resolve(OUT_DIR, "sitemap.xml");
      if (!existsSync(file)) return;
      const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
      const xml = readFileSync(file, "utf8").replace(
        /<lastmod>[^<]*<\/lastmod>/g,
        `<lastmod>${today}</lastmod>`
      );
      writeFileSync(file, xml);
      console.log(`sitemap.xml lastmod set to ${today}`);
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapLastmod()],
  // Keep existing REACT_APP_* env vars working alongside VITE_*
  envPrefix: ["VITE_", "REACT_APP_"],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    // Same output folder as Create React App, so hosting config stays valid
    outDir: OUT_DIR,
    // Serve images as files (cached, loaded only when shown) instead of
    // inlining ~70 skill/theme SVGs into the JavaScript bundle
    assetsInlineLimit: 0,
  },
});
