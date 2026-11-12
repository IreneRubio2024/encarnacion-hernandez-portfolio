import { Link } from "@tanstack/react-router";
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
import catalogo from "@/assets/exposicion-rectorado-2008-catalogo.jpg.asset.json";
import r1 from "@/assets/rectorado-2008-01-fachada-rectorado.jpg.asset.json";
import r2 from "@/assets/rectorado-2008-02-sala-pinturas-y-bronces.jpg.asset.json";
import r3 from "@/assets/rectorado-2008-03-sala-vista-general.jpg.asset.json";
import r4 from "@/assets/rectorado-2008-04-sala-de-la-muralla-cabezas.jpg.asset.json";
import r5 from "@/assets/rectorado-2008-05-sala-de-la-muralla-detalle.jpg.asset.json";
import r6 from "@/assets/rectorado-2008-06-cabeza-de-bronce.jpg.asset.json";
import r7 from "@/assets/rectorado-2008-07-mascara-de-bronce.jpg.asset.json";
import r8 from "@/assets/rectorado-2008-08-joyas-en-vitrina.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { rutas, useContent, useLang, useT } from "@/i18n";

const vistas = [v01, v02, v03, v04, v05, v06, v07, v08, v09, v10].map((v) => v.url);

const fotosRectorado = [r1, r2, r3, r4, r5, r6, r7, r8].map((r) => r.url);

export function Exposiciones() {
  const lang = useLang();
  const t = useT().expo;
  const { exposicionesConImagenes, otrasExposiciones } = useContent();
  const ALT = t.vistaAlt;
  const [sel, setSel] = useState<string | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="container-site">
      <h1 className="sr-only">{t.h1}</h1>

      <section aria-labelledby="destacada" className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <img src={catalogo.url} alt={t.catalogoAlt} className="block h-auto w-full object-contain" />
        </Reveal>
        <Reveal className="md:col-span-6" delay={150}>
          <h2 id="destacada" className="eyebrow mb-3">{t.destacada}</h2>
          <p className="display-lg mb-2">{t.titulo}</p>
          <p className="mb-2">{t.lugar}</p>
          <p className="mb-6 text-muted-foreground">{t.fechas}</p>
          <p className="leading-relaxed">{t.descripcion}</p>
          <blockquote className="mt-6">
            <p className="signature text-2xl italic tracking-normal">{t.cita}</p>
            <footer className="mt-3 text-sm text-muted-foreground">{t.citaFuente}</footer>
          </blockquote>
        </Reveal>
        <figure className="mx-auto mt-16 w-full max-w-[320px] sm:max-w-[480px] md:col-span-12">
          <div className="aspect-[4/3] w-full">
            <iframe src="https://player.vimeo.com/video/1480632?dnt=1" title={t.videoTitle} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">{t.videoCaption}</figcaption>
        </figure>
        <div className="md:col-span-12"><GaleriaRectorado /></div>
      </section>

      <section aria-labelledby="recientes" className="pt-24">
        <Reveal><h2 id="recientes" className="display-lg mb-6">{t.recientes}</h2></Reveal>
        <div className="space-y-16 mb-12">
          {exposicionesConImagenes.map((e) => (
            <Reveal key={e.titulo}>
              <article>
                <img src={e.cartel} alt={t.cartelAlt(e.titulo)} loading="lazy" className="block h-auto w-full max-w-[480px] object-contain" />
                {e.sala && <img src={e.sala} alt={t.salaAlt} loading="lazy" className="mt-6 block h-auto w-full object-contain" />}
                <div className="mt-6 space-y-1 lowercase">
                  <h3 className="text-base">«{e.titulo}»</h3>
                  <p className="text-muted-foreground">{e.lugar}</p>
                  <p className="text-muted-foreground">{e.fechas}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <ul>
          {otrasExposiciones.map((e) => (
            <li key={e.titulo} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]">
              <span className="text-muted-foreground">{e.anio}</span>
              <span>«{e.titulo}»</span>
              <span className="text-muted-foreground">{e.lugar}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="vistas" className="pt-24">
        <Reveal><h2 id="vistas" className="display-lg mb-6">{t.vistas}</h2></Reveal>
        <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
          <div className="masonry">
            {vistas.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 80}>
                <DialogTrigger asChild>
                  <Button variant="gallery" size="gallery" onClick={(ev) => { opener.current = ev.currentTarget; setSel(src); }} aria-label={t.ampliarVista(i + 1)}>
                    <img src={src} alt={ALT} loading="lazy" className="h-auto w-full object-contain" />
                    <span className="mt-3 block text-sm text-muted-foreground">{t.vista}</span>
                  </Button>
                </DialogTrigger>
              </Reveal>
            ))}
          </div>
          <DialogContent onCloseAutoFocus={(ev) => { ev.preventDefault(); opener.current?.focus(); }} className="max-h-[92dvh] max-w-5xl overflow-y-auto pt-16">
            {sel && <>
              <img src={sel} alt={ALT} className="max-h-[78dvh] w-full object-contain" />
              <DialogTitle className="text-base font-normal text-muted-foreground">{t.vista}</DialogTitle>
              <DialogDescription className="sr-only">{ALT}</DialogDescription>
            </>}
          </DialogContent>
        </Dialog>
      </section>

      <div className="pt-20"><Link to={rutas[lang].trayectoria} className="nav-link">{t.todas}</Link></div>
    </div>
  );
}

function GaleriaRectorado() {
  const t = useT().expo;
  const [idx, setIdx] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const n = fotosRectorado.length;
  const foto = idx === null ? null : { src: fotosRectorado[idx], alt: t.fotosRectorado[idx] ?? "" };
  return (
    <Dialog open={idx !== null} onOpenChange={(o) => !o && setIdx(null)}>
      <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {fotosRectorado.map((src, i) => { const f = { src, alt: t.fotosRectorado[i] ?? "" }; return (
          <li key={f.src}>
            <DialogTrigger asChild>
              <button type="button" className="group block w-full cursor-pointer" aria-label={t.ampliar(f.alt)} onClick={(e) => { opener.current = e.currentTarget; setIdx(i); }}>
                <span className="work-frame block aspect-[4/3] overflow-hidden"><img src={f.src} alt={f.alt} loading="lazy" className="h-full w-full object-cover" /></span>
              </button>
            </DialogTrigger>
          </li>
        ); })}
      </ul>
      <DialogContent
        onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus(); }}
        onKeyDown={(e) => {
          if (idx === null) return;
          if (e.key === "ArrowRight") { e.preventDefault(); setIdx((idx + 1) % n); }
          if (e.key === "ArrowLeft") { e.preventDefault(); setIdx((idx - 1 + n) % n); }
        }}
        className="flex max-h-[92dvh] w-auto max-w-[95vw] flex-col items-center overflow-auto bg-background pt-16"
      >
        {foto && <>
          <img src={foto.src} alt={foto.alt} className="block h-auto max-h-[80dvh] w-auto max-w-full object-contain" />
          <DialogTitle className="sr-only">{foto.alt}</DialogTitle>
          <DialogDescription className="sr-only">{t.flechas}</DialogDescription>
        </>}
      </DialogContent>
    </Dialog>
  );
}
