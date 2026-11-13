import { createFileRoute } from "@tanstack/react-router";
import { Artista } from "@/components/pages/Artista";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("es").meta.artista;

export const Route = createFileRoute("/la-artista")({
  head: () => seo("es", "/la-artista", { title: m.title, description: m.description, ogDescription: m.og, type: "profile", image: shareImages.estudio("es") }),
  component: Artista,
});
