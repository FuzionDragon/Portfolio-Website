import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://davidl2.nelify.app",
  integrations: [sitemap()],
});
