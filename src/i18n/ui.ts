/**
 * Textos cortos de interfaz. `es` es la fuente de verdad: `en` está tipado
 * contra sus claves, así que olvidar una traducción rompe el chequeo de tipos.
 * Contenido largo (productos, planes) en ./content.ts.
 */

export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

/** Formato `og:locale`. */
export const ogLocales: Record<Lang, string> = {
  es: "es_CO",
  en: "en_US",
};

const es = {
  "meta.title": "Soluciones de software para pymes · codejairo",
  "meta.description":
    "Software listo para tu negocio: menú QR, tienda en línea, agendamiento de citas, CRM, catálogo B2B e inventario. Recibes el código fuente, alojado a tu nombre y sin mensualidades obligatorias.",

  "nav.label": "Principal",
  "nav.projects": "Proyectos",
  "nav.solutions": "Soluciones",
  "nav.plans": "Planes",
  "nav.whatsapp": "Escríbeme por WhatsApp",
  "nav.whatsappShort": "WhatsApp",
  "nav.email": "Escríbeme",
  "nav.emailShort": "Contacto",
  "lang.label": "Idioma",

  "hero.eyebrow": "Soluciones listas para tu negocio",
  "hero.title1": "Software tuyo.",
  "hero.title2": "Sin mensualidades.",
  "hero.lead":
    "Seis productos base que adapto a tu empresa. Recibes el código fuente completo, desplegado y alojado a tu nombre.",
  "hero.ctaPrimary": "Ver soluciones",
  "hero.ctaWhatsapp": "Cotizar por WhatsApp",
  "hero.ctaEmail": "Cotizar por correo",
  "hero.promise1.title": "El código es tuyo",
  "hero.promise1.text": "Recibes el código fuente completo para usarlo y modificarlo.",
  "hero.promise2.title": "Alojado a tu nombre",
  "hero.promise2.text": "Dominio y servidor en tu cuenta, no en la mía.",
  "hero.promise3.title": "Pagos colombianos",
  "hero.promise3.text": "Wompi, ePayco o Mercado Pago integrados.",

  "solutions.title": "Soluciones",
  "solutions.lead": "Cuéntame cómo funciona tu negocio y te digo cuál encaja. Las demos se irán publicando aquí.",
  "solutions.forWhom": "Ideal para",
  "solutions.stack": "Tecnologías",
  "status.available": "Disponible",
  "status.soon": "Próximamente",
  "price.from": "Desde",
  "price.quote": "A cotizar",
  "price.perMonth": "/ mes",
  "card.more": "ver la solución y su demo",
  "card.quote": "Cotizar",
  "card.notify": "Avísame",

  "plans.title": "Elige cuánto adaptarlo",
  "plans.level": "Nivel",
  "plans.popular": "Recomendado",
  "plans.monthly.title": "Plan mensual opcional",
  "plans.monthly.text":
    "Hosting, copias de seguridad, actualizaciones de seguridad y horas fijas de cambios cada mes.",

  "cta.title": "¿Tu negocio necesita otra cosa?",
  "cta.text": "Cuéntame qué haces a mano hoy y te digo qué se puede automatizar.",
  "cta.whatsapp": "Hablemos por WhatsApp",
  "cta.email": "Hablemos por correo",

  "about.label": "Quién está detrás",
  "about.title": "Hola, soy Jairo Herrera",
  "about.text":
    "Ingeniero de software full-stack en Medellín. He construido sistemas reales para empresas: un e-commerce B2B, un sistema de contratación pública y una herramienta de seguridad para APIs. Esa experiencia es la base de estas soluciones.",
  "about.photoAlt": "Retrato de Jairo Herrera",
  "about.casesLabel": "Casos de estudio",
  "about.case.higinex": "Higinex · e-commerce B2B",
  "about.case.esp": "ESP Contrata · contratación pública",
  "about.case.guardrail": "Guardrail API · seguridad de APIs",
  "about.portfolio": "Ver portafolio completo",
  "about.externalSite": "(abre el portafolio)",

  "footer.place": "Medellín, Colombia",
  "footer.tagline": "Ingeniería de software a la medida",
  "footer.portfolio": "Portafolio",

  "msg.general": "Hola Jairo, quiero cotizar una solución de software para mi negocio.",
  "msg.quote": "Hola Jairo, me interesa cotizar: {product}.",
  "msg.notify": "Hola Jairo, avísame cuando esté listo: {product}.",
  "msg.subject": "Cotización de software",
} as const;

export type UIKey = keyof typeof es;

const en: Record<UIKey, string> = {
  "meta.title": "Software solutions for small businesses · codejairo",
  "meta.description":
    "Ready-made software for your business: QR menu, online store, appointment booking, CRM, B2B catalog and inventory. You get the source code, hosted under your name, with no mandatory monthly fees.",

  "nav.label": "Main",
  "nav.projects": "Projects",
  "nav.solutions": "Solutions",
  "nav.plans": "Plans",
  "nav.whatsapp": "Message me on WhatsApp",
  "nav.whatsappShort": "WhatsApp",
  "nav.email": "Email me",
  "nav.emailShort": "Contact",
  "lang.label": "Language",

  "hero.eyebrow": "Ready-made solutions for your business",
  "hero.title1": "Your software.",
  "hero.title2": "No monthly fees.",
  "hero.lead":
    "Six base products I adapt to your company. You get the full source code, deployed and hosted under your name.",
  "hero.ctaPrimary": "See solutions",
  "hero.ctaWhatsapp": "Get a quote on WhatsApp",
  "hero.ctaEmail": "Get a quote by email",
  "hero.promise1.title": "The code is yours",
  "hero.promise1.text": "You get the full source code to use and modify.",
  "hero.promise2.title": "Hosted under your name",
  "hero.promise2.text": "Domain and server in your account, not mine.",
  "hero.promise3.title": "Colombian payments",
  "hero.promise3.text": "Wompi, ePayco or Mercado Pago built in.",

  "solutions.title": "Solutions",
  "solutions.lead": "Tell me how your business works and I'll tell you which one fits. Demos will be published here.",
  "solutions.forWhom": "Ideal for",
  "solutions.stack": "Technologies",
  "status.available": "Available",
  "status.soon": "Coming soon",
  "price.from": "From",
  "price.quote": "Quote",
  "price.perMonth": "/ month",
  "card.more": "see the solution and its demo",
  "card.quote": "Get a quote",
  "card.notify": "Notify me",

  "plans.title": "Choose how much to adapt it",
  "plans.level": "Level",
  "plans.popular": "Recommended",
  "plans.monthly.title": "Optional monthly plan",
  "plans.monthly.text": "Hosting, backups, security updates and a fixed number of change hours every month.",

  "cta.title": "Does your business need something else?",
  "cta.text": "Tell me what you still do by hand and I'll tell you what can be automated.",
  "cta.whatsapp": "Let's talk on WhatsApp",
  "cta.email": "Let's talk by email",

  "about.label": "Who's behind this",
  "about.title": "Hi, I'm Jairo Herrera",
  "about.text":
    "Full-stack software engineer based in Medellín. I've built real systems for companies: a B2B e-commerce platform, a public procurement system and an API security tool. That experience is the foundation of these solutions.",
  "about.photoAlt": "Portrait of Jairo Herrera",
  "about.casesLabel": "Case studies",
  "about.case.higinex": "Higinex · B2B e-commerce",
  "about.case.esp": "ESP Contrata · public procurement",
  "about.case.guardrail": "Guardrail API · API security",
  "about.portfolio": "See full portfolio",
  "about.externalSite": "(opens the portfolio)",

  "footer.place": "Medellín, Colombia",
  "footer.tagline": "Custom software engineering",
  "footer.portfolio": "Portfolio",

  "msg.general": "Hi Jairo, I'd like a quote for a software solution for my business.",
  "msg.quote": "Hi Jairo, I'd like a quote for: {product}.",
  "msg.notify": "Hi Jairo, let me know when this is ready: {product}.",
  "msg.subject": "Software quote",
};

export const ui: Record<Lang, Record<UIKey, string>> = { es, en };
