import { createFileRoute } from "@tanstack/react-router";
import { Trayectoria } from "@/components/pages/Trayectoria";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("es").meta.trayectoria;

export const Route = createFileRoute("/trayectoria")({
  head: () => seo("es", "/trayectoria", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.estudio("es") }),
  component: Trayectoria,
});
