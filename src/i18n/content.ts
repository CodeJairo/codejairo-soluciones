/**
 * Contenido largo por idioma: textos de cada producto y de los niveles.
 * El inglés está tipado contra el español (misma forma).
 */
import type { ProductId } from "../data/products";
import type { Lang } from "./ui";

interface ProductCopy {
  name: string;
  who: string;
  feats: string[];
}

interface PlanCopy {
  name: string;
  includes: string;
  excludes: string;
}

interface Content {
  products: Record<ProductId, ProductCopy>;
  plans: { base: PlanCopy; custom: PlanCopy; bespoke: PlanCopy };
}

const es: Content = {
  products: {
    "menu-qr": {
      name: "Menú digital QR + pedidos a WhatsApp",
      who: "Restaurantes, cafeterías, comidas rápidas y food trucks.",
      feats: ["Menú con fotos, precios y adicionales", "Pedido armado y enviado a tu WhatsApp", "Modo mesa y modo domicilio"],
    },
    ecommerce: {
      name: "Ecommerce con pasarela colombiana",
      who: "Marcas que hoy venden solo por Instagram o WhatsApp.",
      feats: ["Catálogo con variantes y filtros", "Pagos con Wompi, ePayco o Mercado Pago", "Panel de pedidos, inventario y cupones"],
    },
    agenda: {
      name: "Agendamiento de citas",
      who: "Barberías, spas, consultorios, veterinarias y talleres.",
      feats: ["Reservas por servicio y profesional", "Recordatorios por correo y WhatsApp", "Abono anticipado opcional"],
    },
    crm: {
      name: "Landing + mini CRM",
      who: "Inmobiliarias, academias, agencias y servicios profesionales.",
      feats: ["Landing con formulario y WhatsApp", "Pipeline Kanban de clientes", "Origen del contacto y conversión"],
    },
    b2b: {
      name: "Catálogo B2B para mayoristas",
      who: "Distribuidoras y mayoristas con clientes recurrentes.",
      feats: ["Lista de precios por cliente", "Pedido rápido por referencia o Excel", "Repetir pedido con un clic"],
    },
    pos: {
      name: "Inventario y punto de venta",
      who: "Tiendas de barrio, ferreterías, papelerías y minimercados.",
      feats: ["Venta con lector de código de barras", "Alertas de stock y cierre de caja", "Funciona sin internet"],
    },
  },
  plans: {
    base: {
      name: "Base",
      includes: "Tu logo, colores y textos. Dominio y despliegue a tu nombre.",
      excludes: "No incluye cambios de flujo ni pantallas nuevas.",
    },
    custom: {
      name: "Personalizado",
      includes: "Todo lo de Base, más ajustes de campos, flujos y reportes acordados por escrito.",
      excludes: "No incluye integraciones con sistemas externos.",
    },
    bespoke: {
      name: "A la medida",
      includes: "Todo lo anterior, más módulos nuevos e integraciones con tu ERP o facturación electrónica.",
      excludes: "Alcance definido en cada propuesta.",
    },
  },
};

const en: Content = {
  products: {
    "menu-qr": {
      name: "QR digital menu + WhatsApp orders",
      who: "Restaurants, cafés, fast food and food trucks.",
      feats: ["Menu with photos, prices and add-ons", "Order built and sent to your WhatsApp", "Dine-in and delivery modes"],
    },
    ecommerce: {
      name: "Online store with Colombian payments",
      who: "Brands that only sell through Instagram or WhatsApp today.",
      feats: ["Catalog with variants and filters", "Payments with Wompi, ePayco or Mercado Pago", "Orders, inventory and coupons dashboard"],
    },
    agenda: {
      name: "Appointment booking",
      who: "Barbershops, spas, clinics, vets and repair shops.",
      feats: ["Booking by service and professional", "Email and WhatsApp reminders", "Optional upfront deposit"],
    },
    crm: {
      name: "Landing page + mini CRM",
      who: "Real estate, academies, agencies and professional services.",
      feats: ["Landing page with form and WhatsApp", "Kanban pipeline for leads", "Lead source and conversion tracking"],
    },
    b2b: {
      name: "B2B catalog for wholesalers",
      who: "Distributors and wholesalers with repeat customers.",
      feats: ["Price list per customer", "Quick order by SKU or Excel upload", "One-click reorder"],
    },
    pos: {
      name: "Inventory and point of sale",
      who: "Corner shops, hardware stores, stationers and minimarkets.",
      feats: ["Barcode scanner checkout", "Low-stock alerts and daily cash-up", "Works offline"],
    },
  },
  plans: {
    base: {
      name: "Base",
      includes: "Your logo, colors and copy. Domain and deployment under your name.",
      excludes: "Does not include flow changes or new screens.",
    },
    custom: {
      name: "Customized",
      includes: "Everything in Base, plus field, flow and report adjustments agreed in writing.",
      excludes: "Does not include integrations with external systems.",
    },
    bespoke: {
      name: "Bespoke",
      includes: "Everything above, plus new modules and integrations with your ERP or e-invoicing.",
      excludes: "Scope defined in each proposal.",
    },
  },
};

export const content: Record<Lang, Content> = { es, en };
