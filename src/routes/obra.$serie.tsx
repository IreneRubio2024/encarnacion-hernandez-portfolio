import { createFileRoute, notFound } from "@tanstack/react-router";
import { getSerie } from "@/data/obra";
import { MasonryGallery } from "@/components/site/Gallery";

export const Route = createFileRoute("/obra/$serie")({
  loader: ({ params }) => {
    const serie = getSerie(params.serie);
    if (!serie) throw notFound();
    return { slug: serie.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? getSerie(loaderData.slug) : undefined;
    const t = s ? `${s.nombre} — Encarnación Hernández` : "Serie no disponible";
    return {
      meta: [
        { title: t },
        { name: "description", content: s?.intro ?? "Serie no encontrada." },
        { property: "og:title", content: t },
        { property: "og:description", content: s?.intro ?? "Serie no encontrada." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SeriePage,
});

function SeriePage() {
  const { slug } = Route.useLoaderData();
  const serie = getSerie(slug);
  if (!serie) return null;
  return (
    <>
      <h2 className="display-lg mb-3">{serie.nombre}</h2>
      <p className="mb-12 max-w-xl text-muted-foreground">{serie.intro}</p>
      <MasonryGallery tone={serie.slug === "joyas-de-autor" ? "dark" : "light"} items={serie.piezas.map((pieza) => ({ pieza, serie: serie.nombre }))} />
    </>
  );
}
