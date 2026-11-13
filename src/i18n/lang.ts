import { useRouterState } from "@tanstack/react-router";
import { absUrl, type ShareImage } from "@/lib/site";

export type Lang = "es" | "en";
export const LANG_KEY = "idioma";

/** Spanish lives at /, English at /en/... with the same page slugs. */
export const langFromPath = (path: string): Lang => (path === "/en" || path.startsWith("/en/") ? "en" : "es");

/** Same page in the other language. */
export function pathInLang(path: string, lang: Lang): string {
  const base = langFromPath(path) === "en" ? path.replace(/^\/en/, "") || "/" : path;
  if (lang === "es") return base;
  return base === "/" ? "/en/" : `/en${base}`;
}

export function useLang(): Lang {
  return langFromPath(useRouterState({ select: (s) => s.location.pathname }));
}

/** Preferred language on first visit: Spanish only if the browser language is Spanish. */
export const browserLang = (languages: readonly string[]): Lang =>
  languages[0]?.toLowerCase().startsWith("es") ? "es" : "en";

export const rutas = {
  es: { inicio: "/", obra: "/obra", serie: "/obra/$serie", exposiciones: "/exposiciones", textos: "/textos", actualidad: "/actualidad", artista: "/la-artista", contacto: "/contacto", trayectoria: "/trayectoria" },
  en: { inicio: "/en", obra: "/en/obra", serie: "/en/obra/$serie", exposiciones: "/en/exposiciones", textos: "/en/textos", actualidad: "/en/actualidad", artista: "/en/la-artista", contacto: "/en/contacto", trayectoria: "/en/trayectoria" },
} as const;

/** head() for a page: unique title/description, canonical and hreflang alternates. */
export function seo(lang: Lang, esPath: string, m: { title: string; description: string; ogDescription?: string; type?: string; image: ShareImage }) {
  const self = absUrl(pathInLang(esPath, lang));
  const i = m.image;
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.ogDescription ?? m.description },
      { property: "og:type", content: m.type ?? "website" },
      { property: "og:url", content: self },
      { property: "og:locale", content: lang === "en" ? "en_GB" : "es_ES" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: i.url },
      { property: "og:image:width", content: String(i.width) },
      { property: "og:image:height", content: String(i.height) },
      { property: "og:image:alt", content: i.alt },
      { name: "twitter:image", content: i.url },
      { name: "twitter:image:alt", content: i.alt },
    ],
    links: [
      { rel: "canonical", href: self },
      { rel: "alternate", hrefLang: "es", href: absUrl(pathInLang(esPath, "es")) },
      { rel: "alternate", hrefLang: "en", href: absUrl(pathInLang(esPath, "en")) },
      { rel: "alternate", hrefLang: "x-default", href: absUrl(pathInLang(esPath, "es")) },
    ],
  };
}
