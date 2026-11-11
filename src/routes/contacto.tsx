import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Encarnación Hernández" },
      { name: "description", content: "Contacta con Encarnación Hernández. Majadahonda, Madrid." },
      { property: "og:title", content: "Contacto — Encarnación Hernández" },
      { property: "og:description", content: "Escríbeme a ehrozas@gmail.com." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  return (
    <div className="container-site">
      <Reveal>
                <h1 className="display-xl mb-8">Hablemos</h1>
        <a href="mailto:ehrozas@gmail.com" className="nav-link break-all text-2xl md:text-3xl">ehrozas@gmail.com</a>
      </Reveal>
      <Reveal className="mt-14 grid gap-10 sm:grid-cols-2" delay={150}>
        <div><p className="eyebrow mb-2">Ubicación</p><p>Majadahonda, Madrid, España</p></div>
        <div>
          <p className="eyebrow mb-2">Redes</p>
          <div className="flex flex-col">
            <a className="nav-link w-fit" href="https://www.linkedin.com/encarnacion-hernandez-rozas" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="nav-link w-fit" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
