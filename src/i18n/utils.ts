import { site } from "../config";
import { defaultLang, languages, ui, type Lang, type UIKey } from "./ui";

export const langs = Object.keys(languages) as Lang[];

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

function normalize(path: string): string {
  const clean = path.replace(/\/{2,}/g, "/");
  return clean.length > 1 ? clean.replace(/\/+$/, "") : "/";
}

/** Idioma de una URL según su primer segmento (`/en/...` → `en`). */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return isLang(first) ? first : defaultLang;
}

/** Ruta sin prefijo de idioma: `/en/foo` → `/foo`. */
export function stripLang(path: string): string {
  const [, first, ...rest] = normalize(path).split("/");
  if (isLang(first) && first !== defaultLang) return normalize(`/${rest.join("/")}`);
  return normalize(path);
}

/** Antepone el prefijo del idioma (el español vive en la raíz). Siempre con barra final; respeta anclas. */
export function localizePath(path: string, lang: Lang): string {
  const [pathname, hash] = path.split("#");
  const base = stripLang(pathname || "/");
  const clean = normalize(lang === defaultLang ? base : `/${lang}${base}`);
  const localized = clean === "/" ? clean : `${clean}/`;
  return hash !== undefined ? `${localized}#${hash}` : localized;
}

/** Traductor de textos de interfaz con fallback al idioma por defecto. */
export function useTranslations(lang: Lang) {
  return (key: UIKey, vars: Record<string, string> = {}): string => {
    const text = ui[lang][key] ?? ui[defaultLang][key];
    return text.replace(/\{(\w+)\}/g, (match, name: string) => vars[name] ?? match);
  };
}

/** Portafolio en el mismo idioma: codejairo.me/ o codejairo.me/en/. */
export function portfolioUrl(lang: Lang): string {
  return `${site.portfolioUrl}${localizePath("/", lang)}`;
}

/**
 * Enlace de contacto con mensaje prellenado: WhatsApp si hay número
 * configurado; si no, correo con el mismo texto.
 */
export function contactLink(lang: Lang, message: string): { href: string; channel: "whatsapp" | "email" } {
  if (site.whatsapp) {
    return { href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, channel: "whatsapp" };
  }
  const subject = ui[lang]["msg.subject"];
  return {
    href: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    channel: "email",
  };
}
