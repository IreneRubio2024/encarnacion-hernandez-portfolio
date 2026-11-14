import { Reveal } from "@/components/site/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { agruparPorDecada, trayectoria as trayectoriaEs, type FilaTrayectoria } from "@/data/trayectoria";
import { Link } from "@tanstack/react-router";
import { rutas, useContent, useLang, useT } from "@/i18n";
import { AwardsGallery } from "@/components/site/AwardsGallery";

function Filas({ filas }: { filas: FilaTrayectoria[] }) {
  return (
    <ul>
      {filas.map((fila, i) => (
        <li key={i} className="tray-row grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[8.75rem_minmax(0,1fr)]">
          {fila.anio && <span className="text-muted-foreground">{fila.anio}</span>}
          <span className={fila.anio ? "min-w-0" : "min-w-0 sm:col-span-2"}>{fila.texto}</span>
        </li>
      ))}
    </ul>
  );
}

function Exposiciones({ filas, titulo }: { filas: FilaTrayectoria[]; titulo: string }) {
  const decadas = agruparPorDecada(filas);
  return (
    <Accordion type="multiple" defaultValue={decadas.slice(0, 1).map(({ decada }) => String(decada))}>
      {decadas.map(({ decada, filas: entradas }) => (
        <AccordionItem key={decada} value={String(decada)}>
          <AccordionTrigger className="tray-decada py-4 text-foreground hover:text-primary focus-visible:outline-primary">
            <span className="sr-only">{titulo}, </span>{decada}–{decada + 9}
          </AccordionTrigger>
          <AccordionContent className="pb-4" role="group"><Filas filas={entradas} /></AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Trayectoria() {
  const t = useT().trayectoria;
  const { trayectoria } = useContent();
  const lang = useLang();
  const primeraExpo = trayectoriaEs.findIndex((s) => s.titulo.startsWith("Exposiciones"));
  return (
    <div className="container-site">
      <h1 className="sr-only">{t.h1}</h1>
      <Link to={rutas[lang].artista} className="nav-link mb-10 inline-block text-sm">{t.volver}</Link>
      <div className="space-y-16 md:space-y-20">
        {trayectoria.map((s, idx) => (
          <section key={s.titulo} id={idx === primeraExpo ? "exposiciones" : undefined} className="scroll-mt-32 grid gap-8 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-4"><h2 className="display-lg max-w-sm">{s.titulo}</h2></Reveal>
            <div className="min-w-0 md:col-span-8">
              <div className="tray-bio space-y-6">
                {s.parrafos.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {trayectoriaEs[idx]?.titulo === "Premios" ? <AwardsGallery /> : trayectoriaEs[idx]?.titulo.startsWith("Exposiciones") ? <Exposiciones filas={s.filas} titulo={s.titulo} /> : <Filas filas={s.filas} />}
              {s.etapas.length > 0 && <div className="space-y-10">
                {s.etapas.map((etapa) => (
                  <div key={etapa.titulo} className={s.parrafos.length ? "mt-10" : ""}>
                    <h3 className="tray-etapa mb-4">{etapa.titulo}</h3>
                    <div className="tray-bio space-y-6">
                      {etapa.parrafos.map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                    <Filas filas={etapa.filas} />
                  </div>
                ))}
              </div>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
