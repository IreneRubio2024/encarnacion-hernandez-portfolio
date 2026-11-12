import { createFileRoute } from "@tanstack/react-router";
import { ObraLayout } from "@/components/pages/Obra";
import { seo, uiFor } from "@/i18n";

const m = uiFor("en").meta.obra;

export const Route = createFileRoute("/en/obra")({
  head: () => ({ meta: seo("en", "/obra", { title: m.title, description: m.description, ogDescription: m.og }).meta }),
  component: ObraLayout,
});
