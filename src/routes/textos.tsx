import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { citas, textoPalencia, textosCriticos, type TextoCritico } from "@/data/textos";

export const Route = createFileRoute("/textos")({
  head: () => ({
    meta: [
      { title: "Textos — Encarnación Hernández" },
      { name: "description", content: "Textos críticos sobre la obra de Encarnación Hernández, de Rosario Camacho Martínez y otros autores." },
      { property: "og:title", content: "Textos — Encarnación Hernández" },
      { property: "og:description", content: "«Es en la escultura donde su voluntad se afirma.» Rosario Camacho Martínez." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Textos,
});

function Textos() {
  const [open, setOpen] = useState(false);
  return (
    <div className="container-site">
      <h1 className="sr-only">textos</h1>
      <Reveal>
        <blockquote className="max-w-4xl text-[2rem] font-light leading-tight md:text-[48px]">«Es en la escultura donde su voluntad se afirma.»</blockquote>
        <p className="mt-8">{textoPalencia.autora}</p>
        <p className="text-sm text-muted-foreground">presidenta de la Real Academia de Bellas Artes de San Telmo, Málaga · texto para la exposición de Palencia, 2025</p>
        <button type="button" className="btn-ghost-sm mt-6 cursor-pointer" aria-expanded={open} aria-controls="texto-completo" onClick={() => setOpen(!open)}>
          {open ? "cerrar texto" : "leer texto completo"}
        </button>
        <article id="texto-completo" hidden={!open} className="mt-10 max-w-[720px] text-[17px] font-medium leading-relaxed">
          <h2 className="mb-6 text-2xl">{textoPalencia.titulo}</h2>
          {textoPalencia.parrafos.map((p, i) => <p key={i} className="mb-5">{p}</p>)}
          <p className="mt-8">{textoPalencia.autora}</p>
          <p className="text-muted-foreground">{textoPalencia.cargo}</p>
        </article>
      </Reveal>
      {textosCriticos.map((t, i) => <Entrada key={t.titulo} t={t} id={`texto-${i + 1}`} />)}
      <Reveal className="mt-24 grid gap-12 md:grid-cols-3" delay={150}>
        {citas.filter((c) => !textosCriticos.some((t) => t.cita === c.texto)).map((c) => (
          <figure key={c.autor}>
            <blockquote className="text-xl font-light leading-snug">«{c.texto}»</blockquote>
            <figcaption className="mt-4 text-sm"><span>{c.autor}</span><br /><span className="text-muted-foreground">{c.fuente}</span></figcaption>
          </figure>
        ))}
      </Reveal>
    </div>
  );
}

function Entrada({ t, id }: { t: TextoCritico; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal className="mt-24">
      <blockquote className="max-w-4xl text-[1.75rem] leading-tight md:text-[40px]">«{t.cita}»</blockquote>
      <p className="mt-8">{t.autor}</p>
      <p className="max-w-3xl text-sm text-muted-foreground">{t.fuente}</p>
      <button type="button" className="btn-ghost-sm mt-6 cursor-pointer" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? "cerrar texto" : "leer texto completo"}
      </button>
      <article id={id} hidden={!open} className="mt-10 max-w-[720px] text-[17px] font-medium leading-relaxed">
        <h2 className="mb-6 text-2xl">{t.titulo}</h2>
        {t.parrafos.map((p, i) => <p key={i} className={t.poema ? "mb-5 whitespace-pre-line" : "mb-5"}>{p}</p>)}
        <p className="mt-8">{t.autor}</p>
        <p className="text-muted-foreground">{t.fuente}</p>
      </article>
    </Reveal>
  );
}
