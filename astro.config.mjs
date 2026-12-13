import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://davidl2.netlify.app",
  integrations: [sitemap()],
});
