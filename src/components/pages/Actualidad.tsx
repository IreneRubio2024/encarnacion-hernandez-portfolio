import { Reveal } from "@/components/site/Reveal";
import { useContent, useT } from "@/i18n";

export function Actualidad() {
  const t = useT().actualidad;
  const { actualidad } = useContent();
  return (
    <div className="container-site">
      <h1 className="sr-only">{t.h1}</h1>
      <Reveal>
        <ul className="max-w-4xl">
          {actualidad.map((n, i) => (
            <li key={i} className="grid gap-2 border-t border-muted-foreground/30 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <span className="text-muted-foreground">{n.fecha}</span>
              <div><h2 className="text-lg">{n.titulo}</h2><p className="mt-1 text-muted-foreground">{n.texto}</p></div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
