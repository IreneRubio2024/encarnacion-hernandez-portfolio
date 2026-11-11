import { createFileRoute, notFound } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { getSerie, type Pieza } from "@/data/obra";
import { Reveal } from "@/components/site/Reveal";
import { Tags, WorkImage } from "@/components/site/WorkCard";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/obra/$serie")({
  loader: ({ params }) => {
    const serie = getSerie(params.serie);
    if (!serie) throw notFound();
    return { slug: serie.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? getSerie(loaderData.slug) : undefined;
    const t = s ? `${s.nombre} — Encarnación Hernández` : "Serie no disponible";
    return {
      meta: [
        { title: t },
        { name: "description", content: s?.intro ?? "Serie no encontrada." },
        { property: "og:title", content: t },
        { property: "og:description", content: s?.intro ?? "Serie no encontrada." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SeriePage,
});

function Dato({ k, v }: { k: string; v?: string | undefined }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 border-t border-border py-3 text-sm">
      <dt className="text-muted-foreground">{k}</dt><dd>{v ?? "Por añadir"}</dd>
    </div>
  );
}

function SeriePage() {
  const { slug } = Route.useLoaderData();
  const serie = getSerie(slug);
  const [sel, setSel] = useState<Pieza | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  if (!serie) return null;
  return (
    <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
      <p className="mb-12 max-w-xl text-lg text-muted-foreground">{serie.intro}</p>
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {serie.piezas.map((p, i) => (
          <Reveal key={p.id} delay={i * 80}>
            <DialogTrigger asChild>
            <Button variant="gallery" size="gallery" onClick={(event) => { opener.current = event.currentTarget; setSel(p); }} aria-label={`Ver detalle de ${p.titulo}`}>
              <WorkImage p={p} className="aspect-[4/5]" />
              <h2 className="mt-5 whitespace-normal text-2xl group-hover:text-primary">{p.titulo}</h2>
              {p.placeholder && <p className="mt-1 text-sm text-muted-foreground">Marcador provisional</p>}
              <div className="mt-3"><Tags p={p} /></div>
            </Button>
            </DialogTrigger>
          </Reveal>
        ))}
      </div>
        <DialogContent onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus(); }} className="max-h-[92dvh] max-w-5xl overflow-y-auto pt-16">
          {sel && (
            <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
              {sel.imagen
                ? <img src={sel.imagen} alt={sel.alt ?? `${sel.titulo}. ${sel.descripcion}`} className="max-h-[78dvh] w-full object-contain" />
                : <WorkImage p={sel} className="aspect-[4/5]" />}
              <div>
                <p className="eyebrow mb-3">{serie.nombre}</p>
                <DialogTitle className="font-display text-4xl">{sel.titulo}</DialogTitle>
                <DialogDescription className={sel.descripcion ? "mt-4 text-base" : "sr-only"}>{sel.descripcion || sel.alt || sel.titulo}</DialogDescription>
                <dl className="mt-8">
                  {(sel.anio || sel.placeholder) && <Dato k="Año" v={sel.anio} />}
                  {(sel.material || sel.placeholder) && <Dato k="Material" v={sel.material} />}
                  {sel.tecnica && <Dato k="Técnica" v={sel.tecnica} />}
                  {(sel.medidas || sel.placeholder) && <Dato k="Medidas" v={sel.medidas} />}
                </dl>
              </div>
            </div>
          )}
        </DialogContent>
    </Dialog>
  );
}
