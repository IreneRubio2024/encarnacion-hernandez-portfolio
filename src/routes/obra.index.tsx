import { createFileRoute } from "@tanstack/react-router";
import { ObraIndex } from "@/components/pages/Obra";
import { seo, uiFor } from "@/i18n";

const m = uiFor("es").meta.obraIndex;

export const Route = createFileRoute("/obra/")({
  head: () => seo("es", "/obra", { title: m.title, description: m.description, ogDescription: m.og }),
  component: ObraIndex,
});
