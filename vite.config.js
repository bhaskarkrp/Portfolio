import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const OUT_DIR = "build";
const buildDate = () => new Date().toISOString().slice(0, 10); // YYYY-MM-DD (UTC)

// Stamps the build date into the deployed sitemap.xml (<lastmod>) and into the
// structured data in index.html ("dateModified"), so search engines see a fresh
// date on each deploy without manual edits.
function stampBuildDate() {
  return {
    name: "stamp-build-date",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        /"dateModified": "[^"]*"/g,
        `"dateModified": "${buildDate()}"`
      );
    },
    closeBundle() {
      const file = resolve(OUT_DIR, "sitemap.xml");
      if (!existsSync(file)) return;
      const today = buildDate();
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
  plugins: [react(), stampBuildDate()],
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
