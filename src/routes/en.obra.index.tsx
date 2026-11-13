import { createFileRoute } from "@tanstack/react-router";
import { ObraIndex } from "@/components/pages/Obra";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("en").meta.obraIndex;

export const Route = createFileRoute("/en/obra/")({
  head: () => seo("en", "/obra", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.serie("en", "escultura") }),
  component: ObraIndex,
});
