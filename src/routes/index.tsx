import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/confinamiento-4-horizontal.jpg.asset.json";
import { series } from "@/data/obra";
import { Reveal } from "@/components/site/Reveal";
import { WorkImage } from "@/components/site/WorkCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { name: "description", content: "Modernidad clásica: escultura en bronce a la cera perdida, joyas de autor, pintura y obra gráfica." },
      { property: "og:title", content: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { property: "og:description", content: "Modernidad clásica. Cada pieza se funde una sola vez." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: hero.url },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section id="inicio-hero" className="relative -mt-[76px] flex min-h-dvh items-end overflow-hidden">
        <img src={hero.url} alt="Dibujo de la serie «Dibujos en el confinamiento»" className="hero-img absolute inset-0 h-full w-full object-cover" />
        <div className="hero-veil absolute inset-0" aria-hidden />
        <div className="container-site relative pb-16 pt-40 md:pb-24">
          <div className="hero-headline max-w-2xl">
            <p className="eyebrow mb-6">Escultora · Orfebre · Pintora</p>
            <h1 className="display-xl">Clásica<br /><em className="italic text-primary">modernidad</em></h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Escultura en bronce a la cera perdida, vidrio, joyas de autor, pintura y grabado.
              Cada pieza se funde una sola vez y no existe una segunda versión.
            </p>
            <div className="mt-10"><Link to="/obra" className="btn-primary">Ver obra <span aria-hidden>→</span></Link></div>
          </div>
          <p className="mt-16 text-xs tracking-[0.18em] uppercase text-muted-foreground">De la serie «Dibujos en el confinamiento»</p>
        </div>
      </section>

      <section className="container-site pt-28">
        <Reveal className="mb-12 flex items-end justify-between border-b border-border pb-6">
          <h2 className="text-4xl md:text-5xl">Obra</h2>
          <Link to="/obra" className="nav-link">Ver todo</Link>
        </Reveal>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {series.map((s, i) => {
            const pieza = s.piezas[0];
            if (!pieza) return null;
            return (
            <Reveal key={s.slug} delay={i * 90}>
              <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
                <WorkImage p={pieza} className="aspect-[3/4] [&_img]:object-cover" />
                <h3 className="mt-5 text-2xl transition-colors group-hover:text-primary">{s.nombre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.intro}</p>
              </Link>
            </Reveal>
          ); })}
        </div>
      </section>

      <section aria-labelledby="destacada-inicio" className="container-site pt-32">
        <Reveal className="border-t border-border pt-10">
          <h2 id="destacada-inicio" className="eyebrow mb-6">Exposición destacada</h2>
          <p className="max-w-3xl font-display text-3xl leading-tight md:text-4xl">Exposición retrospectiva en el Rectorado de la Universidad de Málaga</p>
          <p className="mt-4 text-primary">julio de 2008</p>
          <blockquote className="mt-8 max-w-2xl border-l border-primary pl-6">
            <p className="font-display text-2xl italic">«La artista nos ofrece la posibilidad de pensar al sujeto desde diversos ángulos»</p>
            <footer className="mt-3 text-sm text-muted-foreground">El Punto de las Artes, agosto de 2008</footer>
          </blockquote>
          <div className="mt-8"><Link to="/exposiciones" className="nav-link">Ver exposiciones <span aria-hidden>→</span></Link></div>
        </Reveal>
      </section>

      <section className="container-site grid gap-10 pt-32 md:grid-cols-2">
        <Reveal><h2 className="display-lg">La materia como forma <em className="italic text-primary">de expresión</em></h2></Reveal>
        <Reveal delay={150} className="flex flex-col justify-end gap-6 text-lg leading-relaxed text-muted-foreground">
          <p>Desde una modernidad clásica, Encarnación Hernández trabaja el bronce, el vidrio, el metal precioso y el papel con la misma atención al gesto y al oficio.</p>
          <div><Link to="/la-artista" className="nav-link">Conocer a la artista</Link></div>
        </Reveal>
      </section>
    </>
  );
}
