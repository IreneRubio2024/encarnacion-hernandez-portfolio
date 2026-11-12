import * as es from "./es";
import * as en from "./en";
import { useLang, type Lang } from "./lang";
import type { Pieza, Serie } from "@/data/obra";

export * from "./lang";

export const uiFor = (lang: Lang) => (lang === "en" ? en.ui : es.ui);
export const useT = () => uiFor(useLang());

const tr = (v: string) => en.valores[v] ?? v;

/** Spanish data with English overlays; artwork titles stay in Spanish. */
function seriesEn(): Serie[] {
  return es.contenido.series.map((s) => ({
    ...s,
    nombre: en.series[s.slug]?.nombre ?? s.nombre,
    intro: en.series[s.slug]?.intro ?? s.intro,
    piezas: s.piezas.map((p) => {
      const o = en.piezas[p.id];
      const out: Pieza = { ...p };
      if (o?.alt) out.alt = o.alt;
      if (p.descripcion && o?.descripcion) out.descripcion = o.descripcion;
      if (p.nota && o?.nota) out.nota = o.nota;
      if (p.material) out.material = tr(p.material);
      if (p.tecnica) out.tecnica = tr(p.tecnica);
      if (p.medidas) out.medidas = p.medidas.replace(/(\d),(\d)/g, "$1.$2");
      return out;
    }),
  }));
}

let enCache: ReturnType<typeof build> | null = null;
function build() {
  return {
    series: seriesEn(),
    trayectoria: en.trayectoria,
    actualidad: en.actualidad,
    exposicionesConImagenes: es.contenido.exposicionesConImagenes.map((e) => ({ ...e, fechas: en.fechasExposiciones[e.titulo] ?? e.fechas })),
    otrasExposiciones: en.otrasExposiciones,
  };
}
export function contentFor(lang: Lang) {
  if (lang === "es") return es.contenido;
  return (enCache ??= build());
}
export const useContent = () => contentFor(useLang());
