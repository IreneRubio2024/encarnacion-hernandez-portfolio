import { Reveal } from "@/components/site/Reveal";
import { useT } from "@/i18n";

export function Contacto() {
  const t = useT().contacto;
  return (
    <div className="container-site">
      <Reveal>
        <h1 className="display-xl mb-8">{t.titulo}</h1>
        <a href="mailto:ehrozas@gmail.com" className="nav-link break-all text-2xl md:text-3xl">ehrozas@gmail.com</a>
      </Reveal>
      <Reveal className="mt-14 grid gap-10 sm:grid-cols-2" delay={150}>
        <div><p className="eyebrow mb-2">{t.ubicacion}</p><p>{t.lugar}</p></div>
        <div>
          <p className="eyebrow mb-2">{t.redes}</p>
          <div className="flex flex-col">
            <a className="nav-link w-fit" href="https://www.linkedin.com/in/encarnaci%C3%B3n-hern%C3%A1ndez-rozas-59632658/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="nav-link w-fit" href="https://www.facebook.com/encarnacion.hernandezrozas" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
