import { createFileRoute, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { series } from "@/data/obra";

export const Route = createFileRoute("/obra")({
  head: () => ({
    meta: [
      { title: "Obra — Encarnación Hernández" },
      { name: "description", content: "Escultura, joyas de autor, pintura y obra gráfica de Encarnación Hernández." },
      { property: "og:title", content: "Obra — Encarnación Hernández" },
      { property: "og:description", content: "Cuatro series: escultura, joyas de autor, pintura y obra gráfica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObraLayout,
});

function ObraLayout() {
  const enSerie = !!useMatchRoute()({ to: "/obra/$serie", fuzzy: true });
  return (
    <div className="container-site">
      {!enSerie && <h1 className="sr-only">obra</h1>}
      {enSerie && <nav aria-label="Series de obra" className="mb-10 flex flex-wrap gap-x-6">
        {series.map((s) => (
          <Link key={s.slug} to="/obra/$serie" params={{ serie: s.slug }} className="nav-link">{s.nombre}</Link>
        ))}
      </nav>}
      <Outlet />
    </div>
  );
}
