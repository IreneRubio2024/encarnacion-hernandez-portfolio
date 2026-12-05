import { Reveal } from "@/components/site/Reveal";
import { gruposActualidad } from "@/data/actualidad";
import { useContent, useT } from "@/i18n";

export function Actualidad() {
  const t = useT().actualidad;
  const { actualidad } = useContent();
  return (
    <div className="container-site">
      <h1 className="sr-only">{t.h1}</h1>
      {gruposActualidad.map((g) => {
        const noticias = actualidad.filter((n) => n.grupo === g);
        if (!noticias.length) return null;
        return (
          <Reveal key={g}>
            <section aria-labelledby={`actualidad-${g}`} className="mb-16 max-w-5xl">
              <h2 id={`actualidad-${g}`} className="eyebrow mb-4">{t.grupos[g]}</h2>
              <ul>
                {noticias.map((n) => (
                  <li key={n.titulo} className="grid gap-2 border-t border-muted-foreground/30 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
                    <span className="text-muted-foreground">{n.fecha}</span>
                    <div>
                      <h3 className="text-lg">{n.titulo}</h3>
                      <p className="mt-1 text-muted-foreground">{n.texto}</p>
                      {n.imagenes && (
                        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                          {n.imagenes.map((img) => (
                            <li key={img.src} className="flex aspect-[4/3] items-center justify-center bg-tile-light p-2">
                              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-contain" />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
