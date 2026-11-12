import { createFileRoute } from "@tanstack/react-router";
import { Actualidad } from "@/components/pages/Actualidad";
import { seo, uiFor } from "@/i18n";

const m = uiFor("es").meta.actualidad;

export const Route = createFileRoute("/actualidad")({
  head: () => seo("es", "/actualidad", { title: m.title, description: m.description, ogDescription: m.og }),
  component: Actualidad,
});
