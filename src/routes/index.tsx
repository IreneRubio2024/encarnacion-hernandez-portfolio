import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { series } from "@/data/obra";
import { actualidad } from "@/data/actualidad";
import { textoPalencia } from "@/data/textos";
import nunez from "@/assets/a-nunez-sole.png.asset.json";
import sala from "@/assets/vista-sala-01.jpg.asset.json";
import horno from "@/assets/abriendo-el-horno.jpg.asset.json";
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

const SECTION = "container-site mx-auto pt-24 md:pt-40";
const CTA = "nav-link mt-10 inline-block text-lg font-semibold";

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
    <div className="pb-24 md:pb-40">
      <h1 className="sr-only">Encarnación Hernández</h1>
      <div className="container-site mx-auto flex flex-col items-center pt-4">
        <Link to="/obra/$serie" params={{ serie: "escultura" }} aria-label="A Núñez Solé" className="intro block">
          <img src={nunez.url} alt="A Núñez Solé, cabeza de bronce sobre peana" className="h-[min(600px,55vh)] w-auto object-contain" />
        </Link>
        <span aria-hidden="true" className="intro mt-10 text-xl text-muted-foreground" style={{ animationDelay: "400ms" }}>↓</span>
      </div>

      <section aria-label="Lema" className="container-site mx-auto py-24 text-center md:py-40">
        <Reveal><p className="text-2xl font-semibold md:text-[32px]">clásica modernidad</p></Reveal>
      </section>

      <section aria-labelledby="h-obra" className="container-site mx-auto">
        <h2 id="h-obra" className="sr-only">obra</h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {series.map((s, i) => {
            const p = s.piezas[0];
            return (
              <li key={s.slug}>
                <Reveal delay={i * 120}>
                  <Link to="/obra/$serie" params={{ serie: s.slug }} className="group block">
                    <span className="flex aspect-[4/5] items-center justify-center bg-background">
                      {p?.imagen && <img src={p.imagen} alt={p.alt ?? p.titulo} loading="lazy" className="h-full w-full object-contain transition-opacity duration-300 ease-out group-hover:opacity-80" />}
                    </span>
                    <span className="mt-4 block text-center text-lg font-semibold group-hover:underline">{s.nombre.toLowerCase()}</span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <Section id="h-textos" title="textos">
        <div className="mx-auto max-w-3xl text-center">
          <blockquote className="text-2xl font-semibold leading-snug md:text-4xl">«{cita}»</blockquote>
          <p className="mt-6 text-sm text-muted-foreground">{textoPalencia.autora.toLowerCase()}</p>
          <Link to="/textos" className={CTA}>leer textos →</Link>
        </div>
      </Section>

      <Section id="h-actualidad" title="actualidad">
        <div className="mx-auto max-w-3xl">
          <ul>
            {actualidad.slice(0, 2).map((a) => (
              <li key={a.titulo} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <span className="text-muted-foreground">{a.fecha}</span>
                <span className="font-semibold">{a.titulo}</span>
              </li>
            ))}
          </ul>
          <Link to="/actualidad" className={CTA}>ver toda la actualidad →</Link>
        </div>
      </Section>

      <Section id="h-expo" title="exposiciones">
        <figure className="mx-auto max-w-3xl">
          <span className="flex aspect-[4/3] items-center justify-center bg-background">
            <img src={sala.url} alt="Vista de sala de una exposición de Encarnación Hernández con esculturas y pinturas" loading="lazy" className="h-full w-full object-contain" />
          </span>
          <figcaption className="mt-4 text-sm text-muted-foreground">vista de sala</figcaption>
        </figure>
        <div className="mx-auto max-w-3xl"><Link to="/exposiciones" className={CTA}>ver exposiciones →</Link></div>
      </Section>

      <Section id="h-artista" title="la artista">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <span className="flex aspect-[4/5] items-center justify-center bg-background">
            <img src={horno.url} alt="Abriendo el horno de fundición a la cera perdida" loading="lazy" className="h-full w-full object-contain" />
          </span>
          <div className="leading-relaxed">
            <p className="font-medium">Nacida en Casillas de Flores (Salamanca), se licenció en Escultura en 1977 por la Facultad de Bellas Artes de San Fernando de Madrid. Trabaja el bronce mediante la fundición a la cera perdida, el barro y la piedra.</p>
            <Link to="/la-artista" className={CTA}>conocer a la artista →</Link>
          </div>
        </div>
      </Section>

      <Section id="h-contacto" title="contacto">
        <div className="text-center">
          <a href="mailto:ehrozas@gmail.com" className="nav-link break-all text-2xl font-semibold md:text-3xl">ehrozas@gmail.com</a>
        </div>
      </Section>
    </div>
  );
}
