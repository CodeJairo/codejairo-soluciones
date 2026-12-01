# AGENTS.md — codejairo · Soluciones

Vitrina de productos de software para pymes de **Jairo Esteban Herrera Rentería (`codejairo`)**.
Producción: `https://soluciones.codejairo.me` (subdominio del portafolio `codejairo.me`, que es otro repo: `~/Proyectos/Portfolio`).

## Stack
Astro 5 (SSG) · Tailwind CSS v4 (`@tailwindcss/vite`, sin `tailwind.config.js`) · `@astrojs/sitemap` · fuentes autohospedadas con `@fontsource` (Space Grotesk, Inter, JetBrains Mono) · pnpm · TypeScript estricto. Sin JS de cliente por ahora.

## Estructura
- `src/config.ts` — **datos de negocio**: número de WhatsApp, correo, redes, precios. `null` = fallback (correo en vez de WhatsApp; "A cotizar" en vez de precio).
- `src/data/products.ts` — los 6 productos: `status` (`soon` | `available`), `demoUrl`, `stack`. El orden del array es el de las tarjetas.
- `src/i18n/ui.ts` — textos cortos es/en (`en` tipado contra `es`). `src/i18n/content.ts` — textos de productos y niveles. `src/i18n/utils.ts` — `getLangFromUrl`, `useTranslations` (con `{variables}`), `localizePath`, `contactLink`, `portfolioUrl`.
- `src/sections/home.astro` — página completa; `src/pages/index.astro` y `src/pages/en/index.astro` solo la renderizan.
- `src/layouts/Layout.astro` — SEO: canonical, hreflang (es, en, x-default), Open Graph, Schema.org (`Person` del portafolio + `ProfessionalService` con catálogo).
- `src/styles/global.css` — tokens `@theme` (bg, surface, line*, fg, soft*, muted, faint, accent…) y utilidades `btn-primary`, `btn-ghost`, `btn-dark` (sin padding horizontal: fijarlo con `px-*`), `container-page`, `eyebrow`.

## Diseño
Tema oscuro único, acento lima `#C6F432`, tarjetas redondeadas (20px), botones pill. Basado en el mockup "Página Soluciones · codejairo.me". **No** copiar el estilo brutalista del portafolio.

## Reglas
1. Usar `pnpm`.
2. Todo texto visible o de accesibilidad va en `src/i18n/` en español e inglés.
3. Nueva página: ruta en `src/pages/` y su par en `src/pages/en/`, renderizando el mismo componente.
4. Respetar `prefers-reduced-motion` y foco visible; botones de al menos 44px de alto.
5. No prometer términos legales de la licencia en el copy hasta validar el contrato con un abogado.

## Comandos
`pnpm dev` · `pnpm build` · `pnpm preview` · `pnpm check`
