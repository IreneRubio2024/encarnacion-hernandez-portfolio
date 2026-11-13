import { createFileRoute } from "@tanstack/react-router";
import { Contacto } from "@/components/pages/Contacto";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("en").meta.contacto;

export const Route = createFileRoute("/en/contacto")({
  head: () => seo("en", "/contacto", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.tarjeta("en") }),
  component: Contacto,
});
