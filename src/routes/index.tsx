import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/confinamiento-4-horizontal.jpg.asset.json";
import { series } from "@/data/obra";
import { Reveal } from "@/components/site/Reveal";
import { Tags, WorkImage } from "@/components/site/WorkCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { name: "description", content: "Modernidad clásica: escultura en bronce a la cera perdida, joyas de autor, pintura y obra gráfica." },
      { property: "og:title", content: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { property: "og:description", content: "Modernidad clásica. Cada pieza se funde una sola vez." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const layout = [
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
  "md:col-span-5 md:col-start-2",
  "md:col-span-5 md:col-start-8 md:mt-24",
];

function Index() {
  const destacadas = series.map((s) => ({ serie: s, p: s.piezas[0]! }));
  return (
    <>
      <section>
        <img src={hero.url} alt="Dibujo de la serie «Dibujos en el confinamiento»" className="block h-auto w-full" />
        <figcaption className="container-site pt-3 text-xs text-muted-foreground">De la serie «Dibujos en el confinamiento»</figcaption>
      </section>
      <section className="container-site grid gap-10 pt-16 md:grid-cols-12 md:pt-24">
        <Reveal className="md:col-span-8">
          <p className="eyebrow mb-6">Escultora · Orfebre · Pintora</p>
          <h1 className="display-xl">Encarnación<br />Hernández</h1>
        </Reveal>
        <Reveal className="flex flex-col justify-end gap-8 md:col-span-4" delay={150}>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Escultura en bronce a la cera perdida, vidrio, joyas de autor, pintura y grabado desde una modernidad clásica.
            La materia como forma de expresión: cada pieza se funde una sola vez y no existe una segunda versión.
          </p>
          <div><Link to="/obra" className="btn-primary">Ver obra <span aria-hidden>→</span></Link></div>
        </Reveal>
      </section>

      <section className="container-site pt-32">
        <Reveal><h2 className="display-lg mb-16">Obra destacada</h2></Reveal>
        <div className="grid gap-20 md:grid-cols-12 md:gap-x-10">
          {destacadas.map(({ serie, p }, i) => (
            <Reveal key={serie.slug} className={layout[i] ?? ""}>
              <Link to="/obra/$serie" params={{ serie: serie.slug }} className="group block">
                <WorkImage p={p} className="aspect-[4/5]" />
                <div className="mt-6 flex flex-col gap-3">
                  <p className="eyebrow">{serie.nombre}</p>
                  <h3 className="text-3xl font-semibold transition-colors group-hover:text-primary md:text-4xl">{p.titulo}</h3>
                  <p className="max-w-md text-muted-foreground">{p.descripcion}</p>
                  <Tags p={p} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
