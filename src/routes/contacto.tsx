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
    <div className="container-site pt-16 md:pt-24">
      <Reveal>
        <p className="eyebrow mb-6">Contacto</p>
        <h1 className="display-xl mb-14">Hablemos</h1>
        <a href="mailto:ehrozas@gmail.com" className="font-display text-3xl font-semibold underline decoration-primary decoration-1 underline-offset-8 transition-colors hover:text-primary md:text-6xl break-all">ehrozas@gmail.com</a>
      </Reveal>
      <Reveal className="mt-20 grid gap-10 border-t border-border pt-10 sm:grid-cols-2" delay={150}>
        <div><p className="eyebrow mb-3">Ubicación</p><p className="text-lg">Majadahonda, Madrid, España</p></div>
        <div>
          <p className="eyebrow mb-3">Redes</p>
          <div className="flex flex-col gap-2 text-lg">
            <a className="nav-link w-fit text-lg" href="https://www.linkedin.com/encarnacion-hernandez-rozas" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="nav-link w-fit text-lg" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
