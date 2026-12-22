import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base: the prerender script rewrites asset paths per page depth, so the
// built site works from any folder (a subpath on a host, or a local static server).
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    reportCompressedSize: false,
  },
});
