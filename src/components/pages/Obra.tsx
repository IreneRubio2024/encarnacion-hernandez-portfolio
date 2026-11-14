import { Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { MasonryGallery } from "@/components/site/Gallery";
import { AwardsGallery } from "@/components/site/AwardsGallery";
import { PublicWorksGallery } from "@/components/site/PublicWorksGallery";
import { entradasObra } from "@/data/obra-presentacion";
import { rutas, useContent, useLang, useT } from "@/i18n";

export function ObraLayout() {
  const lang = useLang();
  const t = useT().obra;
  const { series } = useContent();
  const match = useMatchRoute();
  const enSerie = !!(match({ to: "/obra/$serie", fuzzy: true }) || match({ to: "/en/obra/$serie", fuzzy: true }));
  return (
    <div className="container-site">
      {!enSerie && <h1 className="sr-only">{t.h1}</h1>}
      {enSerie && <nav aria-label={t.seriesNav} className="mb-10 flex flex-wrap gap-x-6">
        {series.map((s) => (
          <Link key={s.slug} to={rutas[lang].serie} params={{ serie: s.slug }} className="nav-link">{s.nombre}</Link>
        ))}
      </nav>}
      <Outlet />
    </div>
  );
}

export function ObraIndex() {
  const lang = useLang();
  const t = useT().obra;
  const { series } = useContent();
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8 lg:grid-cols-4">
      {series.map((s) => {
        const entrada = entradasObra[s.slug];
        return (
          <li key={s.slug}>
            <Link to={rutas[lang].serie} params={{ serie: s.slug }} className="group block">
              <span className="work-frame block aspect-[4/5] overflow-hidden"><img src={entrada.imagen} alt={t.entradasAlt[entrada.id]} loading="lazy" className="h-full w-full object-cover object-center" /></span>
              <h2 className="signature mt-3 text-2xl tracking-normal group-hover:text-primary">{s.nombre}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{s.intro}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SeriePage({ slug }: { slug: string }) {
  const t = useT().obra;
  const serie = useContent().series.find((s) => s.slug === slug);
  if (!serie) return null;
  return (
    <>
      <h1 className="sr-only">{serie.nombre}</h1>
      {slug === "escultura" && <nav aria-label={t.enEstaPagina} className="mb-10 flex flex-wrap gap-x-6 gap-y-2 text-lg">
        <a href="#premios-escultura" className="nav-link underline-offset-4 hover:underline">{t.premios} <span aria-hidden="true">↓</span></a>
        <a href="#obra-publica-escultura" className="nav-link underline-offset-4 hover:underline">{t.obraPublica} <span aria-hidden="true">↓</span></a>
      </nav>}
      <MasonryGallery tone={serie.slug === "joyas-de-autor" ? "dark" : "light"} items={serie.piezas.map((pieza) => ({ pieza, serie: serie.nombre }))} />
      {slug === "escultura" && <section aria-labelledby="premios-escultura" className="mt-24 scroll-mt-32">
        <h2 id="premios-escultura" className="display-lg mb-8 scroll-mt-32">{t.premios}</h2>
        <AwardsGallery />
      </section>}
      {slug === "escultura" && <section aria-labelledby="obra-publica-escultura" className="mt-24 scroll-mt-32">
        <h2 id="obra-publica-escultura" className="display-lg mb-8 scroll-mt-32">{t.obraPublica}</h2>
        <PublicWorksGallery />
      </section>}
    </>
  );
}
