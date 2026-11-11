import { createFileRoute, Link } from "@tanstack/react-router";
import { series } from "@/data/obra";
import { Reveal } from "@/components/site/Reveal";

const portada: Record<string, string> = {
  escultura: "baco",
  "joyas-de-autor": "pulsera-2",
  pintura: "la-copa-de-baco",
  "obra-grafica": "xilografia-1",
};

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
      <header className="mb-20">
        <h1 className="motto text-5xl leading-tight md:text-7xl">clásica modernidad</h1>
        <p className="mt-3 text-lg text-muted-foreground">Escultora, orfebre y pintora</p>
      </header>

      <section aria-labelledby="la-obra">
        <h2 id="la-obra" className="display-lg mb-8">La obra</h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8 lg:grid-cols-4">
          {series.map((s) => {
            const p = s.piezas.find((x) => x.id === portada[s.slug]) ?? s.piezas[0];
            if (!p?.imagen) return null;
            return (
              <li key={s.slug}>
                <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
                  <span className={`work-frame flex aspect-[4/5] items-center justify-center p-4 ${s.slug === "joyas-de-autor" ? "bg-tile-dark" : "bg-tile-light"}`}>
                    <img src={p.imagen} alt={p.alt ?? p.titulo} loading="lazy" className="h-full w-full object-contain" />
                  </span>
                  <span className="signature mt-3 block text-2xl tracking-normal group-hover:text-primary">{s.nombre}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <Reveal className="my-28 max-w-4xl">
        <blockquote>
          <p className="display-lg italic">«La materia se enfría una sola vez: no hay segunda versión de una pieza»</p>
        </blockquote>
      </Reveal>

      <section aria-labelledby="destacada-inicio" className="max-w-2xl">
        <Reveal>
          <h2 id="destacada-inicio" className="eyebrow mb-3">Exposición destacada</h2>
          <p className="signature text-3xl leading-snug tracking-normal">Exposición retrospectiva en el Rectorado de la Universidad de Málaga</p>
          <p className="mt-2 text-muted-foreground">julio de 2008</p>
          <blockquote className="mt-6">
            <p className="signature text-2xl italic tracking-normal">«La artista nos ofrece la posibilidad de pensar al sujeto desde diversos ángulos»</p>
            <footer className="mt-2 text-sm text-muted-foreground">El Punto de las Artes, agosto de 2008</footer>
          </blockquote>
          <p className="mt-4"><Link to="/exposiciones" className="nav-link">Ver exposiciones</Link></p>
        </Reveal>
      </section>
    </div>
  );
}
