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
                <Reveal delay={i * 120}>
                  <Link to={r.serie} params={{ serie: s.slug }} className="group block">
                    <span className="block aspect-[4/5] overflow-hidden">
                      {p?.imagen && (
                        <img
                          src={p.imagen}
                          alt={p.alt ?? p.titulo}
                          loading="lazy"
                          className="h-full w-full object-cover transition-opacity duration-300 ease-out group-hover:opacity-80"
                        />
                      )}
                    </span>
                    <span className="mt-4 block text-center text-xl font-semibold group-hover:underline">
                      {s.nombre.toLowerCase()}
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <Section id="h-textos" title={t.textos}>
        <div className="mx-auto max-w-[960px]">
          <blockquote className="home-quote" lang="es">
            «{t.cita}»
          </blockquote>
          <p className="mt-6 text-sm text-muted-foreground">{textoPalencia.autora.toLowerCase()}</p>
          <Link to={r.textos} className={CTA}>
            {t.leerTextos}
          </Link>
        </div>
      </Section>

      <Section id="h-actualidad" title={t.actualidad}>
        <div>
          <ul className="space-y-4 text-xl">
            {actualidad.slice(0, 2).map((a) => (
              <li key={a.titulo}>
                <span className="text-muted-foreground">{a.fecha}</span>
                {" · "}
                <span className="font-semibold">{a.titulo}</span>
              </li>
            ))}
          </ul>
          <Link to={r.actualidad} className={CTA}>
            {t.verActualidad}
          </Link>
        </div>
      </Section>

      <Section id="h-expo" title={t.expo}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.carteles.map((e, i) => (
            <figure key={e.titulo} className="min-w-0">
              <img
                src={imagenes[i]}
                alt={t.cartelAlt(e.titulo)}
                loading="lazy"
                className="block aspect-square w-full object-contain"
              />
              <figcaption className="mt-4 text-center text-[15px] leading-relaxed">
                <span className="block">{e.titulo}</span>
                <span className="block text-muted-foreground">{e.lugar}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link to={r.exposiciones} className={CTA}>
          {t.verExpos}
        </Link>
      </Section>

      <Section id="h-artista" title={t.artista}>
        <div>
          <img src={estudio.url} alt={t.estudioAlt} loading="lazy" className="mx-auto h-auto w-full max-w-[495px]" />
          <div className="reading-text mx-auto mt-8 max-w-[640px] text-xl leading-relaxed">
            <p className="lowercase">{t.bio}</p>
            <Link to={r.artista} className={CTA}>
              {t.conocer}
            </Link>
          </div>
        </div>
      </Section>

      <Section id="h-contacto" title={t.contacto}>
        <div className="text-center">
          {invierno?.imagen && (
            <img
              src={invierno.imagen}
              alt={invierno.alt ?? invierno.titulo}
              loading="lazy"
              className="mx-auto block h-auto w-full max-w-[640px]"
            />
          )}
          <Link
            to={r.contacto}
            className="nav-link mt-16 inline-block text-[30px] font-semibold leading-tight md:text-[44px]"
          >
            {lang === "es" ? "contacta con encarnación →" : "contact encarnación →"}
          </Link>
          <p className="reading-text mx-auto mt-7 max-w-[560px] text-lg leading-relaxed">
            {lang === "es"
              ? "encargos, exposiciones o cualquier consulta sobre su obra."
              : "commissions, exhibitions or any enquiry about her work."}
          </p>
        </div>
      </Section>
    </div>
  );
}
