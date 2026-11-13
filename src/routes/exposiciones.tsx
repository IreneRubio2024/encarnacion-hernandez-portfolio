import { createFileRoute } from "@tanstack/react-router";
import { Exposiciones } from "@/components/pages/Exposiciones";
import { seo, uiFor } from "@/i18n";
import { exposicionesJsonLd } from "@/lib/jsonld";
import { shareImages } from "@/lib/site";

const m = uiFor("es").meta.exposiciones;

export const Route = createFileRoute("/exposiciones")({
  head: () => ({ ...seo("es", "/exposiciones", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.catalogo("es") }), scripts: exposicionesJsonLd() }),
  component: Exposiciones,
});
