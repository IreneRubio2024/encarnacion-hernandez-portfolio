import { createFileRoute } from "@tanstack/react-router";
import { Inicio } from "@/components/pages/Inicio";
import { seo, uiFor } from "@/i18n";
import { homeJsonLd } from "@/lib/jsonld";
import { shareImages } from "@/lib/site";

const m = uiFor("es").meta.home;

export const Route = createFileRoute("/")({
  head: () => ({ ...seo("es", "/", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.tarjeta("es") }), scripts: homeJsonLd("es") }),
  component: Inicio,
});
