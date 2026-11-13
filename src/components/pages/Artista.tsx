import retrato from "@/assets/retrato.jpg.asset.json";
import estudio from "@/assets/taller-estudio-2008.jpg.asset.json";
import horno from "@/assets/abriendo-el-horno.jpg.asset.json";
import acabado from "@/assets/acabado.jpg.asset.json";
import molde from "@/assets/rompiendo-el-molde.jpg.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { Link } from "@tanstack/react-router";
import { rutas, useLang, useT } from "@/i18n";

export const retratoUrl = retrato.url;
const fotos = [horno.url, acabado.url, molde.url];

export function Artista() {
  const t = useT().artista;
  const lang = useLang();
  return (
    <>
    <div className="container-site grid gap-12 md:grid-cols-12">
      <Reveal className="md:col-span-5">
        <figure>
          <img src={retrato.url} alt={t.retratoAlt} className="w-full grayscale" />
          <figcaption className="mt-3 text-xs text-muted-foreground">{t.retratoCap}</figcaption>
        </figure>
      </Reveal>
      <Reveal className="md:col-span-6 md:col-start-7" delay={150}>
        <h1 className="display-xl mb-8">{t.titulo}</h1>
        <div className="space-y-5 leading-relaxed">
          {t.bio.map((p) => <p key={p}>{p}</p>)}
        </div>
        <Link to={rutas[lang].trayectoria} className="nav-link mt-8 text-xl font-semibold">{t.verTrayectoria}</Link>
        <p className="mt-2 text-sm text-muted-foreground">{t.verTrayectoriaNota}</p>
      </Reveal>
    </div>
    <section aria-labelledby="taller" className="container-site pt-24">
      <Reveal>
        <h2 id="taller" className="display-lg mb-3">{t.taller}</h2>
        <p className="mb-10 max-w-2xl">{t.tallerFrase}</p>
        <img src={estudio.url} alt={t.estudioAlt} loading="lazy" className="mx-auto mb-10 h-auto w-full max-w-[495px]" />
      </Reveal>
      <div className="grid gap-10 sm:grid-cols-3">
        {t.fotos.map((f, i) => (
          <Reveal key={f.cap} delay={i * 80}>
            <figure>
              <img src={fotos[i]} alt={f.alt} loading="lazy" className="h-auto w-full object-contain" />
              <figcaption className="mt-3 text-sm text-muted-foreground">{f.cap}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
    </>
  );
}
