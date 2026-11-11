import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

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

const secciones: { titulo: string; filas: { anio: string; texto: string; pendiente?: boolean }[] }[] = [
  { titulo: "Formación", filas: [
    { anio: "1977", texto: "Licenciatura en Escultura, Facultad de Bellas Artes de San Fernando, Madrid" },
    { anio: "—", texto: "Doctorado: tesis «La joya como escultura» (año por añadir)" },
    { anio: "—", texto: "Vidrio, Real Fábrica de Cristales de La Granja (año por añadir)" },
  ] },
  { titulo: "Premios", filas: [1, 2, 3].map((n) => ({ anio: "Año", texto: `Premio pendiente ${n} — por añadir`, pendiente: true })) },
  { titulo: "Exposiciones individuales", filas: [1, 2, 3].map((n) => ({ anio: "Año", texto: `Exposición individual pendiente ${n} — título, lugar y ciudad por añadir`, pendiente: true })) },
  { titulo: "Exposiciones colectivas", filas: [1, 2, 3].map((n) => ({ anio: "Año", texto: `Exposición colectiva pendiente ${n} — título, lugar y ciudad por añadir`, pendiente: true })) },
];

function Trayectoria() {
  return (
    <div className="container-site pt-16 md:pt-24">
      <h1 className="display-xl mb-20">Trayectoria</h1>
      <div className="space-y-20">
        {secciones.map((s) => (
          <Reveal key={s.titulo} className="grid gap-6 md:grid-cols-12">
            <h2 className="text-3xl font-semibold md:col-span-4">{s.titulo}</h2>
            <ul className="md:col-span-8">
              {s.filas.map((f, i) => (
                <li key={i} className={`grid grid-cols-[5rem_1fr] gap-6 border-t border-border py-4 ${f.pendiente ? "text-muted-foreground italic" : ""}`}>
                  <span className="text-primary not-italic">{f.anio}</span><span>{f.texto}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
