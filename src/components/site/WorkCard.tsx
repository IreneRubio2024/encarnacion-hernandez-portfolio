import type { Pieza } from "@/data/obra";
import { useT } from "@/i18n";

export function Tags({ p }: { p: Pieza }) {
  const t = [p.material, p.tecnica, p.anio].filter(Boolean) as string[];
  if (!t.length) return null;
  return <ul className="flex flex-wrap gap-2">{t.map((x) => <li key={x} className="tag">{x}</li>)}</ul>;
}

export function WorkImage({ p, className = "" }: { p: Pieza; className?: string }) {
  const t = useT().gallery;
  if (!p.imagen) {
    return (
      <div className={`placeholder-box ${className}`}>
        <span>{t.pendiente}</span>
      </div>
    );
  }
  return (
    <div className={`work-frame ${className}`}>
      <img src={p.imagen} alt={p.alt ?? `${p.titulo}. ${p.descripcion}`} loading="lazy" className="h-full w-full object-contain" />
    </div>
  );
}
