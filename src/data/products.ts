/**
 * Datos no traducibles de cada producto. Los textos viven en src/i18n/content.ts.
 * El orden del array es el orden de las tarjetas (= orden de lanzamiento).
 *
 * Al lanzar un producto: `status: "available"` y `url` (su landing de venta, que enlaza a la demo).
 * Con `url`, toda la tarjeta lleva a esa landing.
 */
export type ProductStatus = "available" | "soon";

export const productIds = ["menu-qr", "ecommerce", "agenda", "crm", "b2b", "pos"] as const;
export type ProductId = (typeof productIds)[number];

export interface Product {
  id: ProductId;
  status: ProductStatus;
  /** Landing de venta del producto. */
  url: string | null;
  stack: string[];
}

export const products: Product[] = [
  { id: "menu-qr", status: "available", url: "https://menu.codejairo.me", stack: ["Astro", "React", "Tailwind CSS"] },
  { id: "ecommerce", status: "available", url: "https://tienda.codejairo.me", stack: ["Angular", "NestJS", "PostgreSQL"] },
  { id: "agenda", status: "soon", url: null, stack: ["React", "Supabase", "FullCalendar"] },
  { id: "crm", status: "soon", url: null, stack: ["Next.js", "shadcn/ui", "Drizzle"] },
  { id: "b2b", status: "soon", url: null, stack: ["React", "NestJS", "PostgreSQL"] },
  { id: "pos", status: "soon", url: null, stack: ["Tauri", "React", "SQLite"] },
];
