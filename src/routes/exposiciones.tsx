import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import v01 from "@/assets/vista-sala-01.jpg.asset.json";
import v02 from "@/assets/vista-sala-02.jpg.asset.json";
import v03 from "@/assets/vista-sala-03.jpg.asset.json";
import v04 from "@/assets/vista-sala-04.jpg.asset.json";
import v05 from "@/assets/vista-sala-05.jpg.asset.json";
import v06 from "@/assets/vista-sala-06.jpg.asset.json";
import v07 from "@/assets/vista-sala-07.jpg.asset.json";
import v08 from "@/assets/vista-sala-08.jpg.asset.json";
import v09 from "@/assets/vista-sala-09.jpg.asset.json";
import v10 from "@/assets/vista-sala-10.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/exposiciones")({
  head: () => ({
    meta: [
      { title: "Exposiciones — Encarnación Hernández" },
      { name: "description", content: "Exposición destacada, exposiciones recientes y vistas de sala de Encarnación Hernández." },
      { property: "og:title", content: "Exposiciones — Encarnación Hernández" },
      { property: "og:description", content: "Retrospectiva en el Rectorado de la Universidad de Málaga y exposiciones recientes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Exposiciones,
});

const ALT = "Vista de sala de una exposición de Encarnación Hernández con esculturas y pinturas";
const vistas = [v01, v02, v03, v04, v05, v06, v07, v08, v09, v10].map((v) => v.url);

const recientes = [
  { anio: "2022", titulo: "Vuelvo a Málaga", lugar: "Sala Alfajar, Málaga" },
  { anio: "2019", titulo: "Joyas de Autor", lugar: "Galería Carmen Durango, Valladolid" },
  { anio: "2018", titulo: "Joyas de Autor (con Rosana)", lugar: "Museo de Arte Contemporáneo de Mijas" },
  { anio: "2017", titulo: "Clausura Joyas de Autor (2010–17)", lugar: "Fundación Centro Nacional del Vidrio, La Granja de San Ildefonso" },
];

function Exposiciones() {
  const [sel, setSel] = useState<string | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="container-site pt-16 md:pt-24">
      <h1 className="display-xl mb-20">Exposiciones</h1>

      <section aria-labelledby="destacada" className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <div role="img" aria-label="Foto de la exposición pendiente" className="flex aspect-[4/3] items-center justify-center border border-dashed border-border bg-muted/30">
            <span className="eyebrow">Foto de la exposición pendiente</span>
          </div>
        </Reveal>
        <Reveal className="md:col-span-6" delay={150}>
          <h2 id="destacada" className="eyebrow mb-6">Exposición destacada</h2>
          <p className="mb-4 text-3xl leading-tight md:text-4xl font-display">Exposición retrospectiva en el Rectorado de la Universidad de Málaga</p>
          <p className="mb-6 text-primary">julio de 2008</p>
          <p className="text-lg leading-relaxed text-muted-foreground">Exposición individual retrospectiva con pintura, escultura en bronce y vidrio, y joyas de autor en plata. Un hito en su trayectoria artística.</p>
          <blockquote className="mt-8 border-l border-primary pl-6">
            <p className="font-display text-2xl italic">«La artista nos ofrece la posibilidad de pensar al sujeto desde diversos ángulos»</p>
            <footer className="mt-3 text-sm text-muted-foreground">El Punto de las Artes, agosto de 2008</footer>
          </blockquote>
        </Reveal>
      </section>

      <section aria-labelledby="recientes" className="pt-28">
        <Reveal><h2 id="recientes" className="mb-10 text-4xl">Exposiciones recientes</h2></Reveal>
        <ul>
          {recientes.map((e) => (
            <li key={e.titulo} className="grid gap-x-6 gap-y-1 border-t border-border py-5 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]">
              <span className="text-primary">{e.anio}</span>
              <span className="font-display text-xl">«{e.titulo}»</span>
              <span className="text-muted-foreground">{e.lugar}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="vistas" className="pt-28">
        <Reveal><h2 id="vistas" className="mb-10 text-4xl">Vistas de sala</h2></Reveal>
        <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {vistas.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 80}>
                <DialogTrigger asChild>
                  <Button variant="gallery" size="gallery" onClick={(ev) => { opener.current = ev.currentTarget; setSel(src); }} aria-label={`Ampliar vista de sala ${i + 1}`}>
                    <img src={src} alt={ALT} loading="lazy" className="h-auto w-full object-contain" />
                    <span className="mt-3 block text-sm text-muted-foreground">Vista de sala</span>
                  </Button>
                </DialogTrigger>
              </Reveal>
            ))}
          </div>
          <DialogContent onCloseAutoFocus={(ev) => { ev.preventDefault(); opener.current?.focus(); }} className="max-h-[92dvh] max-w-5xl overflow-y-auto pt-16">
            {sel && <>
              <img src={sel} alt={ALT} className="max-h-[78dvh] w-full object-contain" />
              <DialogTitle className="text-base font-normal text-muted-foreground">Vista de sala</DialogTitle>
              <DialogDescription className="sr-only">{ALT}</DialogDescription>
            </>}
          </DialogContent>
        </Dialog>
      </section>

      <div className="pt-20"><Link to="/trayectoria" className="nav-link">Ver todas las exposiciones desde 1982 <span aria-hidden>→</span></Link></div>
    </div>
  );
}
