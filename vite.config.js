import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep existing REACT_APP_* env vars working alongside VITE_*
  envPrefix: ["VITE_", "REACT_APP_"],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    // Same output folder as Create React App, so hosting config stays valid
    outDir: "build",
    // Serve images as files (cached, loaded only when shown) instead of
    // inlining ~70 skill/theme SVGs into the JavaScript bundle
    assetsInlineLimit: 0,
  },
});
