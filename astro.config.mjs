// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.triangulatedstudio.com",
  redirects: {
    "/projects": "/portfolio",
    "/projects/[slug]": "/portfolio/[slug]",
  },
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [icon(), sitemap()],
});
