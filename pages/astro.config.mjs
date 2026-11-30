import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { SITE } from "../src/lib/share.ts";

// Product pages and Writing. The main site's Vite build publishes this output as its public dir.
export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  // The home page is a TanStack route, so Astro does not know it.
  integrations: [sitemap({ customPages: [`${SITE}/`], lastmod: new Date() })],
  // Code blocks inherit the palette instead of a fixed Shiki theme.
  markdown: { syntaxHighlight: false },
  // Same names as the home build's assets, so shared fonts are one file and one cache entry.
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: { assetFileNames: "assets/[name]-[hash][extname]" },
      },
    },
  },
});
