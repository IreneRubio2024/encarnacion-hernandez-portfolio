import { createFileRoute, notFound } from "@tanstack/react-router";
import { SeriePage } from "@/components/pages/Obra";
import { contentFor, seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const lang = "en" as const;

export const Route = createFileRoute("/en/obra/$serie")({
  loader: ({ params }) => {
    const serie = contentFor(lang).series.find((s) => s.slug === params.serie);
    if (!serie) throw notFound();
    return { slug: serie.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? contentFor(lang).series.find((x) => x.slug === loaderData.slug) : undefined;
    const meta = uiFor(lang).meta;
    const title = s ? `${s.nombre} — Encarnación Hernández` : meta.serieMissing;
    const description = s?.intro ?? meta.serieMissingDesc;
    return seo(lang, `/obra/${loaderData?.slug ?? ""}`, { title, description, image: shareImages.serie(lang, loaderData?.slug ?? "escultura") });
  },
  component: Serie,
});

function Serie() {
  const { slug } = Route.useLoaderData();
  return <SeriePage slug={slug} />;
}
