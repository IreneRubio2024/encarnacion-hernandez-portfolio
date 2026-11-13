import { createFileRoute } from "@tanstack/react-router";
import { Actualidad } from "@/components/pages/Actualidad";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("en").meta.actualidad;

export const Route = createFileRoute("/en/actualidad")({
  head: () => seo("en", "/actualidad", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.tarjeta("en") }),
  component: Actualidad,
});
