import { createFileRoute, Link } from "@tanstack/react-router";
import { series } from "@/data/obra";
import { Reveal } from "@/components/site/Reveal";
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
    <div className="grid gap-16 sm:grid-cols-2">
      {series.map((s, i) => {
        const pieza = s.piezas[0];
        if (!pieza) return null;
        return (
        <Reveal key={s.slug} delay={i * 80} className={i % 2 ? "sm:mt-24" : ""}>
          <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
            <WorkImage p={pieza} className="aspect-square" />
            <h2 className="mt-6 text-4xl group-hover:text-primary">{s.nombre}</h2>
            <p className="mt-2 text-muted-foreground">{s.intro}</p>
          </Link>
        </Reveal>
      ); })}
    </div>
  );
}
