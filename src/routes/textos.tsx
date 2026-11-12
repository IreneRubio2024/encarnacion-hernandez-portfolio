import { createFileRoute } from "@tanstack/react-router";
import { Textos } from "@/components/pages/Textos";
import { seo, uiFor } from "@/i18n";

const m = uiFor("es").meta.textos;

export const Route = createFileRoute("/textos")({
  head: () => seo("es", "/textos", { title: m.title, description: m.description, ogDescription: m.og }),
  component: Textos,
});
