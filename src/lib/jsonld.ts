import { exposicionesConImagenes, otrasExposiciones } from "@/data/exposiciones";
import type { Lang } from "@/i18n/lang";
import { SITE_URL, absUrl, shareImages } from "@/lib/site";

export const LINKEDIN = "https://www.linkedin.com/in/encarnaci%C3%B3n-hern%C3%A1ndez-rozas-59632658/";
const ld = (data: object) => ({ type: "application/ld+json", children: JSON.stringify(data) });

export const homeJsonLd = (lang: Lang) => [
  ld({ "@context": "https://schema.org", "@type": "Person", name: "Encarnación Hernández", jobTitle: lang === "en" ? "Artist" : "Artista", url: absUrl(lang === "en" ? "/en/" : "/"), image: shareImages.tarjeta(lang).url, sameAs: [LINKEDIN] }),
  ld({ "@context": "https://schema.org", "@type": "WebSite", name: "Encarnación Hernández", url: `${SITE_URL}/`, inLanguage: ["es", "en"] }),
];

/** Exhibitions as listed on the page: name, year and place only. */
export const exposicionesJsonLd = () => {
  const items = [
    ...exposicionesConImagenes.map((e) => ({ name: e.titulo, year: e.fechas.match(/\d{4}/g)?.pop(), place: e.lugar })),
    ...otrasExposiciones.map((e) => ({ name: e.titulo, year: e.anio, place: e.lugar })),
  ];
  return [ld({
    "@context": "https://schema.org", "@type": "ItemList",
    itemListElement: items.map((e, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "ExhibitionEvent", name: e.name, ...(e.year ? { startDate: e.year } : {}), location: { "@type": "Place", name: e.place } } })),
  })];
};
