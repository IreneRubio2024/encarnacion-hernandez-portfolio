import { createFileRoute } from "@tanstack/react-router";
import retrato from "@/assets/retrato.jpg.asset.json";
import estudio from "@/assets/taller-estudio-2008.jpg.asset.json";
import horno from "@/assets/abriendo-el-horno.jpg.asset.json";
import acabado from "@/assets/acabado.jpg.asset.json";
import molde from "@/assets/rompiendo-el-molde.jpg.asset.json";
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

const taller = [
  { src: horno.url, cap: "Abriendo el horno", alt: "Abriendo el horno de fundición a la cera perdida" },
  { src: acabado.url, cap: "Acabado", alt: "Acabado de una pieza recién fundida" },
  { src: molde.url, cap: "Rompiendo el molde", alt: "Rompiendo el molde para liberar la pieza fundida" },
];

function Artista() {
  return (
    <>
    <div className="container-site grid gap-12 md:grid-cols-12">
      <Reveal className="md:col-span-5">
        <figure>
          <img src={retrato.url} alt="Encarnación Hernández trabajando en un relieve clásico durante su formación en Madrid" className="w-full grayscale" />
          <figcaption className="mt-3 text-xs text-muted-foreground">Trabajando en un relieve clásico durante su formación en Madrid.</figcaption>
        </figure>
      </Reveal>
      <Reveal className="md:col-span-6 md:col-start-7" delay={150}>
                <h1 className="display-xl mb-8">La materia como forma de expresión</h1>
        <div className="space-y-5 leading-relaxed">
          <p>Nacida en Casillas de Flores (Salamanca), se licenció en Escultura en 1977 por la Facultad de Bellas Artes de San Fernando de Madrid.</p>
          <p>Trabaja el bronce mediante la fundición a la cera perdida, el barro y la piedra. Desde el año 2000 trabaja también el vidrio, oficio que aprendió en la Real Fábrica de Cristales de La Granja.</p>
          <p>Sus joyas de autor nacen de su tesis doctoral, «La joya como escultura»: cada joya es una escultura hecha para llevarse puesta.</p>
          <p>Desde hace más de veinte años está vinculada a la comarca de la Axarquía, en Málaga, donde sigue exponiendo y trabajando hoy.</p>
        </div>
      </Reveal>
    </div>
    <section aria-labelledby="taller" className="container-site pt-24">
      <Reveal>
        <h2 id="taller" className="display-lg mb-3">El taller</h2>
        <p className="mb-10 max-w-2xl">Abrir el horno. Acabar la pieza fundida. Romper el molde: el único momento en que se ve si ha salido.</p>
        <img src={estudio.url} alt="Encarnación Hernández trabajando en una cabeza de escayola en su estudio, 2008" loading="lazy" className="mx-auto mb-10 h-auto w-full max-w-[495px]" />
      </Reveal>
      <div className="grid gap-10 sm:grid-cols-3">
        {taller.map((t, i) => (
          <Reveal key={t.cap} delay={i * 80}>
            <figure>
              <img src={t.src} alt={t.alt} loading="lazy" className="h-auto w-full object-contain" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{t.cap}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
    </>
  );
}
