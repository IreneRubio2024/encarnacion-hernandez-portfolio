import { createFileRoute } from "@tanstack/react-router";
import retrato from "@/assets/retrato.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/la-artista")({
  head: () => ({
    meta: [
      { title: "La artista — Encarnación Hernández" },
      { name: "description", content: "Escultora nacida en Casillas de Flores (Salamanca), licenciada en Escultura por Bellas Artes de San Fernando." },
      { property: "og:title", content: "La artista — Encarnación Hernández" },
      { property: "og:description", content: "Bronce, barro, piedra, vidrio y joyas de autor." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: retrato.url },
      { name: "twitter:image", content: retrato.url },
    ],
  }),
  component: Artista,
});

function Artista() {
  return (
    <div className="container-site grid gap-14 pt-16 md:grid-cols-12 md:pt-24">
      <Reveal className="md:col-span-5">
        <figure>
          <img src={retrato.url} alt="Encarnación Hernández trabajando en un relieve clásico durante su formación en Madrid" className="w-full grayscale" />
          <figcaption className="mt-3 text-xs text-muted-foreground">Trabajando en un relieve clásico durante su formación en Madrid.</figcaption>
        </figure>
      </Reveal>
      <Reveal className="md:col-span-6 md:col-start-7" delay={150}>
        <p className="eyebrow mb-6">La artista</p>
        <h1 className="display-lg mb-10">La materia como forma de expresión</h1>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>Nacida en Casillas de Flores (Salamanca), se licenció en Escultura en 1977 por la Facultad de Bellas Artes de San Fernando de Madrid.</p>
          <p>Trabaja el bronce mediante la fundición a la cera perdida, el barro y la piedra. Desde el año 2000 trabaja también el vidrio, oficio que aprendió en la Real Fábrica de Cristales de La Granja.</p>
          <p>Sus joyas de autor nacen de su tesis doctoral, «La joya como escultura»: cada joya es una escultura hecha para llevarse puesta.</p>
          <p>Desde hace más de veinte años está vinculada a la comarca de la Axarquía, en Málaga, donde sigue exponiendo y trabajando hoy.</p>
        </div>
      </Reveal>
    </div>
  );
}
