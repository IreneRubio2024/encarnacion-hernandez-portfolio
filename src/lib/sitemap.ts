import { series } from "@/data/obra";
import { pathInLang } from "@/i18n/lang";
import { absUrl } from "@/lib/site";

/** Every public page, as its Spanish path; each also exists under /en. The 404 is not a page. */
export const paginasPublicas = (): string[] => [
  "/", "/obra", ...series.map((s) => `/obra/${s.slug}`), "/exposiciones", "/textos", "/actualidad", "/la-artista", "/trayectoria", "/contacto",
];

export function buildSitemap(): string {
  const urls = paginasPublicas().flatMap((p) => {
    const es = absUrl(pathInLang(p, "es")), en = absUrl(pathInLang(p, "en"));
    const alt = `<xhtml:link rel="alternate" hreflang="es" href="${es}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${es}"/>`;
    return [es, en].map((loc) => `<url><loc>${loc}</loc>${alt}</url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
