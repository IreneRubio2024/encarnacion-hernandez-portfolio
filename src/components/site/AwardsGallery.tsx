import { premiosEscultura } from "@/data/obra-presentacion";
import { useT } from "@/i18n";
import { MasonryGallery } from "@/components/site/Gallery";

export function AwardsGallery() {
  const t = useT().obra;
  return <MasonryGallery awards items={premiosEscultura.map((p) => {
    const text = t.premiosTextos[p.id as keyof typeof t.premiosTextos];
    return { serie: t.premios, pieza: {
      id: p.id, titulo: p.titulo, anio: p.anio, imagen: p.imagen,
      descripcion: text.premio, alt: text.alt,
      ...(p.medidas ? { material: t.bronce, medidas: p.medidas } : {}),
    } };
  })} />;
}