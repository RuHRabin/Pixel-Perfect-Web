import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  // assets are emitted as separate, cacheable files (relative paths, because the site is served from ruhrbin.site/Pixel-Perfect-Web/).
  // The HTML stays small, so crawlers see the page text quickly instead of hundreds of KB of inlined JavaScript.
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
