import { createFileRoute } from "@tanstack/react-router";
import { Artista, retratoUrl } from "@/components/pages/Artista";
import { seo, uiFor } from "@/i18n";

const m = uiFor("en").meta.artista;

export const Route = createFileRoute("/en/la-artista")({
  head: () => seo("en", "/la-artista", { title: m.title, description: m.description, ogDescription: m.og, type: "profile", image: retratoUrl }),
  component: Artista,
});
