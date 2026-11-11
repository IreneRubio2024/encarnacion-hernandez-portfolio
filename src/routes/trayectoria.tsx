import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { agruparPorDecada, trayectoria, type FilaTrayectoria } from "@/data/trayectoria";

export const Route = createFileRoute("/trayectoria")({
  head: () => ({
    meta: [
      { title: "Trayectoria — Encarnación Hernández" },
      { name: "description", content: "Formación, premios y exposiciones de Encarnación Hernández." },
      { property: "og:title", content: "Trayectoria — Encarnación Hernández" },
      { property: "og:description", content: "Formación, premios y exposiciones." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Trayectoria,
});

function Filas({ filas }: { filas: FilaTrayectoria[] }) {
  return (
    <ul>
      {filas.map((fila, i) => (
        <li key={i} className="grid gap-x-6 gap-y-2 border-t border-border py-5 text-base leading-relaxed sm:grid-cols-[7rem_minmax(0,1fr)]">
          {fila.anio && <span className="font-normal text-primary">{fila.anio}:</span>}
          <span className={fila.anio ? "min-w-0" : "min-w-0 sm:col-span-2"}>{fila.texto}</span>
        </li>
      ))}
    </ul>
  );
}

function Exposiciones({ filas }: { filas: FilaTrayectoria[] }) {
  const decadas = agruparPorDecada(filas);
  return (
    <Accordion type="multiple" defaultValue={decadas.slice(0, 1).map(({ decada }) => String(decada))} className="border-t border-border">
      {decadas.map(({ decada, filas: entradas }) => (
        <AccordionItem key={decada} value={String(decada)}>
          <AccordionTrigger className="py-6 text-base font-light tracking-[0.12em] text-foreground hover:text-primary hover:no-underline focus-visible:outline-primary">
            {decada}–{decada + 9}
          </AccordionTrigger>
          <AccordionContent className="pb-4"><Filas filas={entradas} /></AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function Trayectoria() {
  return (
    <div className="container-site pt-16 md:pt-24">
      <h1 className="display-xl mb-20">Trayectoria</h1>
      <div className="space-y-20 md:space-y-28">
        {trayectoria.map((s) => (
          <section key={s.titulo} className="grid gap-8 md:grid-cols-12 md:gap-10">
            <Reveal className="md:col-span-4"><h2 className="max-w-sm text-3xl leading-tight md:text-4xl">{s.titulo}</h2></Reveal>
            <div className="min-w-0 md:col-span-8">
              <div className="space-y-6 text-base leading-relaxed md:text-lg">
                {s.parrafos.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {s.titulo.startsWith("Exposiciones") ? <Exposiciones filas={s.filas} /> : <Filas filas={s.filas} />}
              {s.etapas.length > 0 && <div className="space-y-10">
                {s.etapas.map((etapa) => (
                  <div key={etapa.titulo} className={s.parrafos.length ? "mt-10" : ""}>
                    <h3 className="mb-5 text-2xl text-primary md:text-3xl">{etapa.titulo}</h3>
                    <div className="space-y-6 text-base leading-relaxed md:text-lg">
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
