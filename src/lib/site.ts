import nunez from "@/assets/a-nunez-sole.png.asset.json";
import catalogo from "@/assets/exposicion-rectorado-2008-catalogo.jpg.asset.json";
import estudio from "@/assets/taller-estudio-2008.jpg.asset.json";
import compartirEs from "@/assets/compartir-es.jpg.asset.json";
import compartirEn from "@/assets/compartir-en.jpg.asset.json";
import { series } from "@/data/obra";
import { ui as es } from "@/i18n/es";
import { ui as en, piezas as piezasEn } from "@/i18n/en";
import type { Lang } from "@/i18n/lang";

/** Public base URL of the site. Change only this when the site moves to its own domain. */
export const SITE_URL = "https://screenshot-to-soul-5377.lovable.app";

export const absUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);

export type ShareImage = { url: string; width: number; height: number; alt: string };

/** Pixel sizes of the images used in link previews. */
const SIZES: Record<string, [number, number]> = {
  [nunez.url]: [305, 488],
  [catalogo.url]: [993, 1323],
  [estudio.url]: [495, 360],
  "/__l5e/assets-v1/d24ac2f6-4a42-4e7e-ba08-f9f97caeb09a/baco.jpg": [885, 1152],
  "/__l5e/assets-v1/16f23d27-faf0-4f86-8573-7dd34dba67f8/broche-4.jpg": [1500, 2000],
  "/__l5e/assets-v1/088324b9-f3f1-4294-b7c5-b3e91bff9777/a-irene.jpg": [1581, 1829],
  "/__l5e/assets-v1/bba24882-edab-49c7-b3a8-948b61e8a589/xilografia-1.jpg": [350, 500],
};

const img = (url: string, alt: string): ShareImage => {
  const [width, height] = SIZES[url] ?? [1200, 630];
  return { url: absUrl(url), width, height, alt };
};

const t = (lang: Lang) => (lang === "en" ? en : es);

export const shareImages = {
  nunez: (lang: Lang) => img(nunez.url, t(lang).home.heroAlt),
  /** 1200×630 card: sculpture, isotipo, name and tagline in the page language. */
  tarjeta: (lang: Lang) => ({ url: absUrl((lang === "en" ? compartirEn : compartirEs).url), width: 1200, height: 630, alt: lang === "en" ? "Encarnación Hernández — classical modernity" : "Encarnación Hernández — la clásica modernidad" }),
  catalogo: (lang: Lang) => img(catalogo.url, t(lang).expo.catalogoAlt),
  estudio: (lang: Lang) => img(estudio.url, t(lang).artista.estudioAlt),
  /** First artwork image of a series; piece alt text in the page language. */
  serie: (lang: Lang, slug: string) => {
    const s = series.find((x) => x.slug === slug) ?? series[0]!;
    const p = s.piezas.find((x) => x.imagen && !x.placeholder)!;
    return img(p.imagen!, (lang === "en" ? piezasEn[p.id]?.alt : undefined) ?? p.alt ?? p.titulo);
  },
};
