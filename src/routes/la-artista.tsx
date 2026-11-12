import { createFileRoute } from "@tanstack/react-router";
import { Artista, retratoUrl } from "@/components/pages/Artista";
import { seo, uiFor } from "@/i18n";

const m = uiFor("es").meta.artista;

export const Route = createFileRoute("/la-artista")({
  head: () => seo("es", "/la-artista", { title: m.title, description: m.description, ogDescription: m.og, type: "profile", image: retratoUrl }),
  component: Artista,
});
