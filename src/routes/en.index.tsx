import { createFileRoute } from "@tanstack/react-router";
import { Inicio } from "@/components/pages/Inicio";
import { seo, uiFor } from "@/i18n";

const m = uiFor("en").meta.home;

export const Route = createFileRoute("/en/")({
  head: () => seo("en", "/", { title: m.title, description: m.description, ogDescription: m.og }),
  component: Inicio,
});
