/**
 * Datos de negocio editables. Todo lo que está en `null` tiene un fallback
 * en la UI, así que el sitio se puede publicar antes de rellenarlo.
 */
import type { ProductId } from "./data/products";

export const site = {
  url: "https://soluciones.codejairo.me",
  portfolioUrl: "https://codejairo.me",
  /** Número en formato internacional sin "+" ni espacios, p. ej. "573001234567". `null` → los CTA usan correo. */
  whatsapp: null as string | null,
  email: "jairoehr@gmail.com",
  github: "https://github.com/codejairo",
  linkedin: "https://www.linkedin.com/in/codejairo/",
};

/**
 * Precios "desde" en texto libre (p. ej. "$1.200.000 COP").
 * `null` → se muestra "A cotizar" / "Quote".
 */
export const prices: {
  products: Record<ProductId, string | null>;
  plans: { base: string | null; custom: string | null };
  monthly: string | null;
} = {
  products: {
    "menu-qr": null,
    ecommerce: null,
    agenda: null,
    crm: null,
    b2b: null,
    pos: null,
  },
  plans: { base: null, custom: null },
  monthly: null,
};
