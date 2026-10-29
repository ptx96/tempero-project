import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Netlify exposes the primary site URL as URL at build time.
const site = process.env.SITE_URL ?? process.env.URL;

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "it",
        locales: { it: "it-IT", en: "en", fr: "fr", es: "es" },
      },
    }),
  ],
  i18n: {
    locales: ["it", "en", "fr", "es"],
    defaultLocale: "it",
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
