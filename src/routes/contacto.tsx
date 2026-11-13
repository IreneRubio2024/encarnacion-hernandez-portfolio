import { createFileRoute } from "@tanstack/react-router";
import { Contacto } from "@/components/pages/Contacto";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("es").meta.contacto;

export const Route = createFileRoute("/contacto")({
  head: () => seo("es", "/contacto", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.tarjeta("es") }),
  component: Contacto,
});
