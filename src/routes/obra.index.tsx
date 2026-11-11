import { createFileRoute, Link } from "@tanstack/react-router";
import { series } from "@/data/obra";
import { WorkImage } from "@/components/site/WorkCard";

export const Route = createFileRoute("/obra/")({
  head: () => ({ meta: [
    { title: "Catálogo de obra — Encarnación Hernández" },
    { name: "description", content: "Escultura, joyas de autor, pintura y obra gráfica de Encarnación Hernández." },
    { property: "og:title", content: "Catálogo de obra — Encarnación Hernández" },
    { property: "og:description", content: "Cuatro series: escultura, joyas de autor, pintura y obra gráfica." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ObraIndex,
});

function ObraIndex() {
  return (
    <ul className="masonry">
      {series.map((s) => {
        const pieza = s.piezas[0];
        if (!pieza) return null;
        return (
          <li key={s.slug}>
            <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
              {pieza.imagen
                ? <span className="work-frame block"><img src={pieza.imagen} alt={pieza.alt ?? pieza.titulo} loading="lazy" className="h-auto w-full" /></span>
                : <WorkImage p={pieza} className="aspect-[4/5]" />}
              <h2 className="mt-3 text-base group-hover:text-primary">{s.nombre}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{s.intro}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
