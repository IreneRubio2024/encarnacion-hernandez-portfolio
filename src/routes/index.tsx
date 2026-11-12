import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { series } from "@/data/obra";
import { actualidad } from "@/data/actualidad";
import { textoPalencia } from "@/data/textos";
import nunez from "@/assets/a-nunez-sole.png.asset.json";
import nunezOscuro from "@/assets/a-nunez-sole-sin-fondo.png.asset.json";
import cartel from "@/assets/exposicion-las-rozas-cartel.jpg.asset.json";
import malagaCartel from "@/assets/exposicion-vuelvo-a-malaga-cartel.jpg.asset.json";
import mitosCartel from "@/assets/exposicion-mitos-cartel.jpg.asset.json";
import retrato from "@/assets/retrato.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";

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

const SECTION = "home-section";
const CTA = "nav-link mt-8 text-xl font-semibold";
const cartelesInicio = [
  { imagen: cartel.url, titulo: "esculturas y pinturas", lugar: "las rozas · 2023" },
  { imagen: malagaCartel.url, titulo: "vuelvo a málaga", lugar: "sala alfajar, málaga · 2022" },
  { imagen: mitosCartel.url, titulo: "mitos, evocaciones y otras historias", lugar: "villanueva de la cañada · 2016" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <h2 id={id} className="sr-only">{title}</h2>
      <Reveal>{children}</Reveal>
    </section>
  );
}

function Index() {
  const cita = "Es en la escultura donde su voluntad se afirma.";
  return (
    <div className="home-scroll">
      <h1 className="sr-only">Encarnación Hernández</h1>
      <div className="home-section flex flex-col items-center pt-4">
        <Link to="/obra/$serie" params={{ serie: "escultura" }} aria-label="A Núñez Solé" className="intro block">
          <img src={nunez.url} alt="A Núñez Solé, cabeza de bronce sobre peana" className="dark:hidden h-[min(600px,55vh)] w-auto object-contain" />
          <img src={nunezOscuro.url} alt="A Núñez Solé, cabeza de bronce sobre peana" className="hidden h-[min(600px,55vh)] w-auto object-contain dark:block" />
        </Link>
        <span aria-hidden="true" className="intro mt-10 text-xl text-muted-foreground" style={{ animationDelay: "400ms" }}>↓</span>
      </div>

      <section aria-label="Lema" className={SECTION}>
        <Reveal><p className="home-statement">la clásica modernidad<br />de encarnación hernández</p></Reveal>
      </section>

      <section aria-labelledby="h-obra" className={SECTION}>
        <h2 id="h-obra" className="sr-only">obra</h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {series.map((s, i) => {
            const p = s.piezas[0];
            return (
              <li key={s.slug}>
                <Reveal delay={i * 120}>
                  <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
                    <span className="block aspect-[4/5] overflow-hidden">
                      {p?.imagen && <img src={p.imagen} alt={p.alt ?? p.titulo} loading="lazy" className="h-full w-full object-cover transition-opacity duration-300 ease-out group-hover:opacity-80" />}
                    </span>
                    <span className="mt-4 block text-center text-xl font-semibold group-hover:underline">{s.nombre.toLowerCase()}</span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <Section id="h-textos" title="textos">
        <div className="mx-auto max-w-[960px]">
          <blockquote className="home-quote">«{cita}»</blockquote>
          <p className="mt-6 text-sm text-muted-foreground">{textoPalencia.autora.toLowerCase()}</p>
          <Link to="/textos" className={CTA}>leer textos →</Link>
        </div>
      </Section>

      <Section id="h-actualidad" title="actualidad">
        <div>
          <ul className="space-y-4 text-xl">
            {actualidad.slice(0, 2).map((a) => (
              <li key={a.titulo}>
                <span className="text-muted-foreground">{a.fecha}</span>{" · "}
                <span className="font-semibold">{a.titulo}</span>
              </li>
            ))}
          </ul>
          <Link to="/actualidad" className={CTA}>ver toda la actualidad →</Link>
        </div>
      </Section>

      <Section id="h-expo" title="exposiciones">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {cartelesInicio.map((e) => (
            <figure key={e.titulo} className="min-w-0">
              <img src={e.imagen} alt={`Cartel de la exposición «${e.titulo}»`} loading="lazy" className="block aspect-square w-full object-contain" />
              <figcaption className="mt-4 text-center text-[15px] leading-relaxed">
                <span className="block">{e.titulo}</span>
                <span className="block text-muted-foreground">{e.lugar}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link to="/exposiciones" className={CTA}>ver exposiciones →</Link>
      </Section>

      <Section id="h-artista" title="la artista">
        <div>
          <img src={retrato.url} alt="Encarnación Hernández trabajando en un relieve clásico durante su formación en Madrid" loading="lazy" className="mx-auto h-auto w-full max-w-[360px] grayscale" />
          <div className="reading-text mx-auto mt-8 max-w-[640px] text-xl leading-relaxed">
            <p className="lowercase">Nacida en Casillas de Flores (Salamanca), se licenció en Escultura en 1977 por la Facultad de Bellas Artes de San Fernando de Madrid. Trabaja el bronce mediante la fundición a la cera perdida, el barro y la piedra.</p>
            <Link to="/la-artista" className={CTA}>conocer a la artista →</Link>
          </div>
        </div>
      </Section>

      <Section id="h-contacto" title="contacto">
        <div className="text-center">
          <a href="mailto:ehrozas@gmail.com" className="nav-link break-all text-xl font-semibold">ehrozas@gmail.com</a>
        </div>
      </Section>
    </div>
  );
}
