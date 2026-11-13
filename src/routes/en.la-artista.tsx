import { createFileRoute } from "@tanstack/react-router";
import { Artista } from "@/components/pages/Artista";
import { seo, uiFor } from "@/i18n";
import { shareImages } from "@/lib/site";

const m = uiFor("en").meta.artista;

export const Route = createFileRoute("/en/la-artista")({
  head: () => seo("en", "/la-artista", { title: m.title, description: m.description, ogDescription: m.og, type: "profile", image: shareImages.estudio("en") }),
  component: Artista,
});
