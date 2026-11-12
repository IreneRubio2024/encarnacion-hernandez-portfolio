import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { actualidad } from "@/data/actualidad";

export const Route = createFileRoute("/actualidad")({
  head: () => ({
    meta: [
      { title: "Actualidad — Encarnación Hernández" },
      { name: "description", content: "Proyectos y exposiciones recientes de Encarnación Hernández." },
      { property: "og:title", content: "Actualidad — Encarnación Hernández" },
      { property: "og:description", content: "Proyectos en curso y exposiciones recientes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Actualidad,
});

function Actualidad() {
  return (
    <div className="container-site">
      <h1 className="mb-12 text-base text-muted-foreground">actualidad</h1>
      <Reveal>
        <ul className="max-w-4xl">
          {actualidad.map((n, i) => (
            <li key={i} className="grid gap-2 border-t border-muted-foreground/30 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <span className="text-muted-foreground">{n.fecha}</span>
              <div><h2 className="text-lg">{n.titulo}</h2><p className="mt-1 text-muted-foreground">{n.texto}</p></div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
