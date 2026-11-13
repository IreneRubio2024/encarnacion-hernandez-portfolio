import { createFileRoute } from "@tanstack/react-router";
import { Trayectoria } from "@/components/pages/Trayectoria";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("en").meta.trayectoria;

export const Route = createFileRoute("/en/trayectoria")({
  head: () => seo("en", "/trayectoria", { title: m.title, description: m.description, ogDescription: m.og, image: shareImages.estudio("en") }),
  component: Trayectoria,
});
