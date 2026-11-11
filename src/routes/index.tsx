import { createFileRoute, Link } from "@tanstack/react-router";
import { series } from "@/data/obra";
import { MasonryGallery, type GalleryItem } from "@/components/site/Gallery";
import { Reveal } from "@/components/site/Reveal";

const seleccion: Record<string, string[]> = {
  escultura: ["baco", "mujer-jirafa", "jano", "cabeza-amarilla", "naufragio", "la-clave-del-agua", "poseidon-en-vidrio", "torso-femenino"],
  "joyas-de-autor": ["pulsera-2", "broche-1", "colgante-1"],
  pintura: ["la-copa-de-baco", "perfil-griego", "pensamiento-triste"],
  "obra-grafica": ["xilografia-1", "a-jawlensky"],
};

const items: GalleryItem[] = series.flatMap((s) =>
  (seleccion[s.slug] ?? []).flatMap((id) => {
    const pieza = s.piezas.find((p) => p.id === id);
    return pieza ? [{ pieza, serie: s.nombre }] : [];
  }),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { name: "description", content: "Clásica modernidad: escultura en bronce a la cera perdida, joyas de autor, pintura y obra gráfica." },
      { property: "og:title", content: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { property: "og:description", content: "Clásica modernidad. Escultura en bronce, joyas de autor, pintura y obra gráfica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="container-site">
      <h1 className="sr-only">Encarnación Hernández — Obra seleccionada</h1>
      <MasonryGallery items={items} />
      <p className="mt-2"><Link to="/obra" className="nav-link">Ver toda la obra</Link></p>

      <section aria-labelledby="destacada-inicio" className="mt-24 max-w-2xl">
        <Reveal>
          <h2 id="destacada-inicio" className="eyebrow mb-3">Exposición destacada</h2>
          <p className="text-2xl leading-snug">Exposición retrospectiva en el Rectorado de la Universidad de Málaga</p>
          <p className="mt-2 text-muted-foreground">julio de 2008</p>
          <blockquote className="mt-6">
            <p className="text-lg italic">«La artista nos ofrece la posibilidad de pensar al sujeto desde diversos ángulos»</p>
            <footer className="mt-2 text-sm text-muted-foreground">El Punto de las Artes, agosto de 2008</footer>
          </blockquote>
          <p className="mt-4"><Link to="/exposiciones" className="nav-link">Ver exposiciones</Link></p>
        </Reveal>
      </section>
    </div>
  );
}
