import { useRef, useState } from "react";
import type { Pieza } from "@/data/obra";
import { WorkImage } from "@/components/site/WorkCard";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n";

export type GalleryItem = { pieza: Pieza; serie: string };

function Dato({ k, v }: { k: string; v?: string | undefined }) {
  const t = useT().gallery;
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 py-2 text-sm">
      <dt className="text-muted-foreground">{k}</dt><dd>{v ?? t.porAnadir}</dd>
    </div>
  );
}

export function MasonryGallery({ items, tone = "light", awards = false, yearLabel }: { items: GalleryItem[]; tone?: "light" | "dark"; awards?: boolean; yearLabel?: string }) {
  const t = useT().gallery;
  const awardText = useT().obra;
  const anioLabel = yearLabel ?? awardText.anioPremio;
  const tile = tone === "dark" ? "bg-tile-dark" : "bg-tile-light";
  const [sel, setSel] = useState<GalleryItem | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  return (
    <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
      <ul className={awards ? "grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" : "grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8 lg:grid-cols-4"}>
        {items.map((it) => {
          const p = it.pieza;
          const ancho = !awards && p.formato === "apaisado";
          return (
            <li key={p.id} className={ancho ? "col-span-2 lg:col-span-4" : undefined}>
              <DialogTrigger asChild>
                <Button variant="gallery" size="gallery" onClick={(e) => { opener.current = e.currentTarget; setSel(it); }} aria-label={t.detalle(p.titulo)}>
                  {p.imagen
                    ? <span className={awards ? "work-frame flex h-[300px] items-center justify-center bg-tile-light p-4" : ancho ? `work-frame flex items-center justify-center px-4 py-8 ${tile}` : `work-frame flex aspect-[4/5] items-center justify-center p-4 ${tile}`}><img src={p.imagen} alt={p.alt ?? `${p.titulo}. ${p.descripcion}`} loading="lazy" className={awards ? "block h-auto max-h-full w-auto max-w-full object-contain" : ancho ? "block h-auto w-full object-contain" : "h-full w-full object-contain"} /></span>
                    : <WorkImage p={p} className="aspect-[4/5]" />}
                  <span className={awards ? "mt-4 block whitespace-normal text-[22px] font-semibold leading-snug group-hover:underline" : "mt-3 block whitespace-normal text-sm text-muted-foreground group-hover:underline"}>
                    {p.titulo}{!awards && p.anio && <span className="text-muted-foreground">, {p.anio}</span>}
                  </span>
                </Button>
              </DialogTrigger>
              {awards && <div className="mt-2 space-y-2 text-base font-normal leading-relaxed">
                <p>{p.descripcion}</p>
                {p.anio && <p className="text-muted-foreground"><span className="sr-only">{anioLabel}: </span>{p.anio}</p>}
                {p.material && <p className="text-muted-foreground">{p.material}</p>}
                {p.medidas && <p className="text-muted-foreground">{p.medidas}</p>}
              </div>}
            </li>
          );
        })}
      </ul>
      <DialogContent onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus(); }} className="max-h-[92dvh] max-w-5xl overflow-y-auto pt-16">
        {sel && (() => { const p = sel.pieza; return (
          <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
            {p.imagen
              ? <img src={p.imagen} alt={p.alt ?? `${p.titulo}. ${p.descripcion}`} className={awards ? "mx-auto block h-auto max-h-[78dvh] w-auto max-w-full object-contain" : "max-h-[78dvh] w-full object-contain"} />
              : <WorkImage p={p} className="aspect-[4/5]" />}
            <div>
              <p className="eyebrow mb-2">{sel.serie}</p>
              <DialogTitle className="signature text-3xl tracking-normal">{p.titulo}</DialogTitle>
              <DialogDescription className={p.descripcion ? "mt-4 text-base" : "sr-only"}>{p.descripcion || p.alt || p.titulo}</DialogDescription>
              <dl className="mt-6">
                {(p.anio || p.placeholder) && <Dato k={awards ? anioLabel : t.anio} v={p.anio} />}
                {(p.material || p.placeholder) && <Dato k={t.material} v={p.material} />}
                {p.tecnica && <Dato k={t.tecnica} v={p.tecnica} />}
                {(p.medidas || p.placeholder) && <Dato k={t.medidas} v={p.medidas} />}
              </dl>
            </div>
          </div>
        ); })()}
      </DialogContent>
    </Dialog>
  );
}
