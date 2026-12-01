/**
 * Datos no traducibles de cada producto. Los textos viven en src/i18n/content.ts.
 * El orden del array es el orden de las tarjetas (= orden de lanzamiento).
 *
 * Al lanzar un producto: `status: "available"` y, si hay demo, `demoUrl`.
 */
export type ProductStatus = "available" | "soon";

export const productIds = ["menu-qr", "ecommerce", "agenda", "crm", "b2b", "pos"] as const;
export type ProductId = (typeof productIds)[number];

export interface Product {
  id: ProductId;
  status: ProductStatus;
  demoUrl: string | null;
  stack: string[];
}

export const products: Product[] = [
  { id: "menu-qr", status: "soon", demoUrl: null, stack: ["Astro", "React", "Supabase"] },
  { id: "ecommerce", status: "available", demoUrl: "https://tienda.codejairo.me", stack: ["Angular", "NestJS", "PostgreSQL"] },
  { id: "agenda", status: "soon", demoUrl: null, stack: ["React", "Supabase", "FullCalendar"] },
  { id: "crm", status: "soon", demoUrl: null, stack: ["Next.js", "shadcn/ui", "Drizzle"] },
  { id: "b2b", status: "soon", demoUrl: null, stack: ["React", "NestJS", "PostgreSQL"] },
  { id: "pos", status: "soon", demoUrl: null, stack: ["Tauri", "React", "SQLite"] },
];
