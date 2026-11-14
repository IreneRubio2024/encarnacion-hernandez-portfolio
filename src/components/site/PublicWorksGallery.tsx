import { obraPublica } from "@/data/obra-presentacion";
import { useT } from "@/i18n";
import { MasonryGallery } from "@/components/site/Gallery";

export function PublicWorksGallery() {
  const t = useT().obra;
  return <MasonryGallery awards yearLabel={t.anioObra} items={obraPublica.map((p) => {
    const text = t.obraPublicaTextos[p.id];
    return { serie: t.obraPublica, pieza: {
      id: p.id, titulo: text.titulo, imagen: p.imagen,
      descripcion: text.lugar, alt: text.alt,
      ...(p.anio ? { anio: p.anio } : {}),
      ...(p.bronce ? { material: t.bronce } : {}),
      ...("medidas" in p && p.medidas ? { medidas: p.medidas } : {}),
    } };
  })} />;
}
