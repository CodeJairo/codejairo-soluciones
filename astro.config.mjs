// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Español en la raíz e inglés bajo /en/. Mantener sincronizado con src/i18n/ui.ts.
export default defineConfig({
  site: "https://soluciones.codejairo.me",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "es", locales: { es: "es", en: "en" } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
