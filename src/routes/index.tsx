import { createFileRoute, Link } from "@tanstack/react-router";
import { series } from "@/data/obra";
import nunez from "@/assets/a-nunez-sole.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { name: "description", content: "Clásica modernidad: escultura en bronce a la cera perdida, joyas de autor, pintura y obra gráfica." },
      { property: "og:title", content: "Encarnación Hernández — Escultora, orfebre y pintora" },
      { property: "og:description", content: "Clásica modernidad. Escultura en bronce, joyas de autor, pintura y obra gráfica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="container-site mx-auto flex flex-col items-center pt-4 pb-10">
      <Link to="/obra/$serie" params={{ serie: "escultura" }} aria-label="A Núñez Solé" className="intro block">
        <img src={nunez.url} alt="A Núñez Solé, cabeza de bronce sobre peana" className="h-[min(600px,55vh)] w-auto object-contain" />
      </Link>
      <nav aria-label="Series de obra" className="intro mt-12" style={{ animationDelay: "300ms" }}>
        <ul className="flex flex-wrap justify-center gap-x-16 gap-y-2">
          {series.map((s) => (
            <li key={s.slug}><Link to="/obra/$serie" params={{ serie: s.slug }} className="nav-link text-[26px] font-semibold">{s.nombre.toLowerCase()}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
