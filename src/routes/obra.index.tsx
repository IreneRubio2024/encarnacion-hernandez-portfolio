import { createFileRoute } from "@tanstack/react-router";
import { ObraIndex } from "@/components/pages/Obra";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("es").meta.obraIndex;

export const Route = createFileRoute("/obra/")({
  head: () => seo("es", "/obra", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.serie("es", "escultura") }),
  component: ObraIndex,
});
