# codejairo · Soluciones

Vitrina de los productos de software de [codejairo.me](https://codejairo.me) para pymes: menú QR, ecommerce, agendamiento, landing + CRM, catálogo B2B e inventario/POS. Español en `/`, inglés en `/en/`.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # dist/
```

## Antes de publicar / al lanzar un producto
- `src/config.ts`: número de WhatsApp (`whatsapp`), precios "desde" y plan mensual.
- `src/data/products.ts`: `status: "available"` y `demoUrl` cuando el producto esté listo.

## Despliegue (Netlify)
Build `pnpm build`, carpeta `dist`, dominio `soluciones.codejairo.me`.

Ver `AGENTS.md` para la arquitectura y las convenciones.
