import { createFileRoute } from "@tanstack/react-router";
import { Textos } from "@/components/pages/Textos";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("en").meta.textos;

export const Route = createFileRoute("/en/textos")({
  head: () => seo("en", "/textos", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.tarjeta("en") }),
  component: Textos,
});
