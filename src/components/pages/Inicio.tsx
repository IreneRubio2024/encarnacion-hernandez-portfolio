import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { textoPalencia } from "@/data/textos";
import nunez from "@/assets/a-nunez-sole.png.asset.json";
import nunezOscuro from "@/assets/a-nunez-sole-sin-fondo.png.asset.json";
import cartel from "@/assets/exposicion-las-rozas-cartel.jpg.asset.json";
import malagaCartel from "@/assets/exposicion-vuelvo-a-malaga-cartel.jpg.asset.json";
import mitosCartel from "@/assets/exposicion-mitos-cartel.jpg.asset.json";
import estudio from "@/assets/taller-estudio-2008.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { rutas, useContent, useLang, useT } from "@/i18n";

const SECTION = "home-section";
const CTA = "nav-link mt-8 text-xl font-semibold";
const imagenes = [cartel.url, malagaCartel.url, mitosCartel.url];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <h2 id={id} className="sr-only">
        {title}
      </h2>
      <Reveal>{children}</Reveal>
    </section>
  );
}

export function Inicio() {
  const lang = useLang();
  const r = rutas[lang];
  const t = useT().home;
  const { series, actualidad } = useContent();

  // Cierre: paisaje de invierno (sale de las pinturas que ya tiene la web)
  const invierno = series
    .flatMap((s) => s.piezas)
    .find((p) => p.titulo?.toLowerCase().includes("invierno"));
  // Ruta de contacto del idioma activo; si no existe en "rutas", usa /contacto
  const contactoHref: string = (r as unknown as Record<string, string>).contacto ?? "/contacto";

  return (
    <div className="home-scroll">
      <h1 className="sr-only">{t.h1}</h1>
      <div className="home-section flex flex-col items-center pt-4">
        <Link to={r.serie} params={{ serie: "escultura" }} aria-label={t.heroLabel} className="intro block">
          <img src={nunez.url} alt={t.heroAlt} className="dark:hidden h-[min(600px,55vh)] w-auto object-contain" />
          <img
            src={nunezOscuro.url}
            alt={t.heroAlt}
            className="hidden h-[min(600px,55vh)] w-auto object-contain dark:block"
          />
        </Link>
        <span
          aria-hidden="true"
          className="intro mt-10 text-xl text-muted-foreground"
          style={{ animationDelay: "400ms" }}
        >
          ↓
        </span>
      </div>

      <section aria-label={t.lema} className={SECTION}>
        <Reveal>
          <p className="home-statement">
            {t.statement[0]}
            <br />
            {t.statement[1]}
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="h-obra" className={SECTION}>
        <h2 id="h-obra" className="sr-only">
          {t.obra}
        </h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {series.map((s, i) => {
            const p = s.piezas[0];
            return (
              <li key={s.slug}>
