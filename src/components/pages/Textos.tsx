import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { textoPalencia, textosCriticos, type TextoCritico } from "@/data/textos";
import { useT } from "@/i18n";
import { palencia as palenciaEn, textos as textosEn, type TraduccionTexto } from "@/i18n/textos.en";

// English mode: translated quote large, Spanish original below in small grey.
function Cita({ es, en, className }: { es: string; en: string | undefined; className: string }) {
  const t = useT().textos;
  if (!t.traduccion || !en) return <blockquote lang="es" className={className}>«{es}»</blockquote>;
  return (
    <>
      <blockquote lang="en" className={className}>«{en}»</blockquote>
      <p lang="es" className="mt-4 max-w-4xl text-sm text-muted-foreground">«{es}»</p>
    </>
  );
}

// English mode only: expandable translation after the Spanish full text.
function Traduccion({ tr, id, titulo, poema }: { tr: TraduccionTexto | undefined; id: string; titulo: string; poema?: boolean }) {
  const t = useT().textos;
  const [open, setOpen] = useState(false);
  if (!t.traduccion || !tr) return null;
  return (
    <div className="mt-10">
      <button type="button" className="btn-ghost-sm cursor-pointer" aria-expanded={open} aria-controls={`${id}-en`} onClick={() => setOpen(!open)}>
        {open ? t.cerrarTraduccion : t.leerTraduccion}
      </button>
      <div id={`${id}-en`} lang="en" hidden={!open} className="mt-8">
        <p className="mb-4 text-sm text-muted-foreground">{t.traduccion}</p>
        <h3 lang="es" className="mb-6 text-2xl">{titulo}</h3>
        {tr.parrafos.map((p, i) => <p key={i} className={poema ? "mb-5 whitespace-pre-line" : "mb-5"}>{p}</p>)}
      </div>
    </div>
  );
}

export function Textos() {
  const t = useT().textos;
  const [open, setOpen] = useState(false);
  return (
    <div className="container-site">
      <h1 className="sr-only">{t.h1}</h1>
      <Reveal>
        <Cita es="Es en la escultura donde su voluntad se afirma." en={palenciaEn.cita} className="max-w-4xl text-[2rem] font-light leading-tight md:text-[48px]" />
        <p className="mt-8">{textoPalencia.autora}</p>
        <p className="text-sm text-muted-foreground">{t.palenciaCargo}</p>
          <button type="button" className="btn-ghost-sm mt-6 cursor-pointer" aria-expanded={open} aria-controls="texto-completo" onClick={() => setOpen(!open)}>
          {open ? t.cerrar : t.abrir}
        </button>
        <article id="texto-completo" lang="es" hidden={!open} className="reading-text mt-10 max-w-[720px] text-[17px] leading-relaxed">
          <h2 className="mb-6 text-2xl">{textoPalencia.titulo}</h2>
          {textoPalencia.parrafos.map((p, i) => <p key={i} className="mb-5">{p}</p>)}
          <p className="mt-8">{textoPalencia.autora}</p>
          <p className="text-muted-foreground">{textoPalencia.cargo}</p>
          <Traduccion tr={palenciaEn} id="texto-completo" titulo={textoPalencia.titulo} />
        </article>
      </Reveal>
      {textosCriticos.map((x, i) => <Entrada key={x.titulo} t={x} id={`texto-${i + 1}`} />)}
    </div>
  );
}

function Entrada({ t, id }: { t: TextoCritico; id: string }) {
  const ui = useT().textos;
  const [open, setOpen] = useState(false);
  return (
    <Reveal className="mt-24">
      <Cita es={t.cita} en={textosEn[t.titulo]?.cita} className="max-w-4xl text-[1.75rem] leading-tight md:text-[40px]" />
      <p className="mt-8">{t.autor}</p>
      <p lang="es" className="max-w-3xl text-sm text-muted-foreground">{t.fuente}</p>
      <button type="button" className="btn-ghost-sm mt-6 cursor-pointer" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? ui.cerrar : ui.abrir}
      </button>
      <article id={id} lang="es" hidden={!open} className="reading-text mt-10 max-w-[720px] text-[17px] leading-relaxed">
        <h2 className="mb-6 text-2xl">{t.titulo}</h2>
        {t.parrafos.map((p, i) => <p key={i} className={t.poema ? "mb-5 whitespace-pre-line" : "mb-5"}>{p}</p>)}
        <p className="mt-8">{t.autor}</p>
        <p className="text-muted-foreground">{t.fuente}</p>
        <Traduccion tr={textosEn[t.titulo]} id={id} titulo={t.titulo} poema={t.poema} />
      </article>
    </Reveal>
  );
}
